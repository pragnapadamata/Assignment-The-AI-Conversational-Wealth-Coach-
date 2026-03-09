"""
Finance Calculator Module
Calculates compound growth using SIP (Systematic Investment Plan) formula.
"""


def calculate_sip_future_value(
    monthly_investment: float,
    expected_return_rate: float,
    investment_years: int
) -> list[dict]:
    """
    Calculate future value of SIP using compound growth formula.
    
    Formula: FV = P × [((1+r)^n - 1) / r] × (1+r)
    Where:
        P = monthly investment
        r = monthly interest rate (annual rate / 12)
        n = total months
    
    Returns list of yearly values for chart visualization.
    """
    if monthly_investment <= 0 or investment_years <= 0:
        return []
    
    # Convert annual return rate to monthly (as decimal)
    monthly_rate = (expected_return_rate / 100) / 12
    total_months = investment_years * 12
    
    yearly_data = []
    cumulative_invested = 0
    
    for year in range(1, investment_years + 1):
        months_this_year = 12
        start_month = (year - 1) * 12
        end_month = year * 12
        
        # Calculate FV at end of this year using SIP formula
        # FV = P × [((1+r)^n - 1) / r]
        n = end_month
        if monthly_rate == 0:
            future_value = monthly_investment * n
        else:
            future_value = monthly_investment * (
                (pow(1 + monthly_rate, n) - 1) / monthly_rate
            )
        
        cumulative_invested += monthly_investment * months_this_year
        
        yearly_data.append({
            "year": year,
            "future_value": round(future_value, 2),
            "total_invested": round(cumulative_invested, 2),
            "returns": round(future_value - cumulative_invested, 2)
        })
    
    return yearly_data
