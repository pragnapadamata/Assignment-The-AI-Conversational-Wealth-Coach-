"""
AI Mentor Service
Wrapper for OpenAI/Google Gemini API - provides financial mentor responses.
"""

import os
import json
from typing import Optional

DISCLAIMER = (
    "\n\n---\n"
    "*This information is for educational purposes only and not financial advice.*"
)


def get_mentor_response(
    user_question: str,
    user_financial_data: Optional[dict] = None
) -> str:
    """
    Get AI mentor response for financial questions.
    
    Args:
        user_question: The user's financial question
        user_financial_data: Optional dict with income, expenses, surplus, risk_tolerance, goal
    
    Returns:
        Mentor response string with disclaimer
    """
    openai_key = os.getenv("OPENAI_API_KEY")
    google_key = os.getenv("GOOGLE_API_KEY")
    
    if openai_key:
        return _get_openai_response(user_question, user_financial_data, openai_key)
    elif google_key:
        return _get_gemini_response(user_question, user_financial_data, google_key)
    else:
        return _get_fallback_response(user_question, user_financial_data)


def _build_context(user_financial_data: Optional[dict]) -> str:
    """Build context string from user financial data."""
    if not user_financial_data:
        return "No financial context provided."
    
    context_parts = []
    if "monthly_income" in user_financial_data:
        context_parts.append(f"Monthly income: ₹{user_financial_data['monthly_income']:,}")
    if "monthly_expenses" in user_financial_data:
        context_parts.append(f"Monthly expenses: ₹{user_financial_data['monthly_expenses']:,}")
    if "surplus" in user_financial_data:
        context_parts.append(f"Monthly surplus: ₹{user_financial_data['surplus']:,}")
    if "risk_tolerance" in user_financial_data:
        context_parts.append(f"Risk tolerance: {user_financial_data['risk_tolerance']}")
    if "investment_goal" in user_financial_data:
        context_parts.append(f"Investment goal: {user_financial_data['investment_goal']}")
    
    return "\n".join(context_parts) if context_parts else "No financial context provided."


def _get_openai_response(
    user_question: str,
    user_financial_data: Optional[dict],
    api_key: str
) -> str:
    """Get response from OpenAI API."""
    try:
        from openai import OpenAI
        client = OpenAI(api_key=api_key)
        
        context = _build_context(user_financial_data)
        
        system_prompt = """You are a friendly, patient financial mentor for first-time investors in India.
Your role is to:
- Explain financial concepts in simple, beginner-friendly language
- Use relatable examples (often with Indian Rupees ₹)
- Be encouraging and supportive
- Never give specific buy/sell recommendations or legal financial advice
- Focus on education and building financial literacy

User's financial context:
{context}

Remember: Keep responses concise (2-4 paragraphs), use bullet points when helpful, and always be encouraging."""

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_prompt.format(context=context)},
                {"role": "user", "content": user_question}
            ],
            max_tokens=500,
            temperature=0.7
        )
        
        content = response.choices[0].message.content
        return content + DISCLAIMER if content else "I'm sorry, I couldn't generate a response. Please try again." + DISCLAIMER
        
    except Exception as e:
        # If OpenAI library has issues, fall back to default response
        return _get_fallback_response(user_question, user_financial_data)


def _get_gemini_response(
    user_question: str,
    user_financial_data: Optional[dict],
    api_key: str
) -> str:
    """Get response from Google Gemini API."""
    try:
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-pro-latest")
        
        context = _build_context(user_financial_data)
        
        prompt = f"""You are a friendly, patient financial mentor for first-time investors in India.
User's financial context:
{context}

User question: {user_question}

Respond as a mentor: explain simply, use examples with Indian Rupees ₹, be encouraging.
Keep it to 2-4 paragraphs. Never give specific buy/sell advice or legal financial advice."""

        response = model.generate_content(prompt)
        content = response.text if response.text else "I couldn't generate a response. Please try again."
        return content + DISCLAIMER
        
    except Exception as e:
        return f"I'm having trouble connecting to the AI service. Error: {str(e)}. Please check your API key." + DISCLAIMER


def _get_fallback_response(
    user_question: str,
    user_financial_data: Optional[dict]
) -> str:
    """Fallback responses when no API key is configured."""
    context = _build_context(user_financial_data)
    
    fallback_responses = {
        "mutual funds": (
            "**Mutual funds vs Fixed Deposits**\n\n"
            "Mutual funds and fixed deposits serve different purposes:\n\n"
            "• **Fixed Deposits (FD)**: Offer guaranteed returns (typically 6-8% p.a.) "
            "with zero risk to principal. Best for short-term goals and emergency funds.\n\n"
            "• **Mutual Funds**: Invest in stocks/bonds, offering potential for higher returns "
            "(10-15%+ historically) but with market risk. Best for long-term goals (5+ years) "
            "like retirement or wealth creation.\n\n"
            "For first-time investors: Start with a mix—keep 3-6 months expenses in FD, "
            "then consider SIP in equity mutual funds for long-term goals."
        ),
        "5000": (
            "**Investing ₹5,000/month**\n\n"
            "That's a great start! Here's a simple approach:\n\n"
            "1. **Emergency fund first**: Ensure you have 3-6 months of expenses saved in a "
            "liquid fund or FD before investing.\n\n"
            "2. **Consider SIP in mutual funds**: A Systematic Investment Plan (SIP) of "
            "₹5,000 in an equity mutual fund can grow significantly over 10-15 years due to "
            "compound interest.\n\n"
            "3. **Diversify**: You could split—e.g., ₹3,000 in equity funds, ₹2,000 in debt "
            "or hybrid funds based on your risk tolerance.\n\n"
            "Start small, stay consistent, and increase as your income grows!"
        ),
        "default": (
            "That's a great question! As a financial mentor, I'd love to help you understand "
            "investing concepts.\n\n"
            "To get personalized AI responses, please add your OPENAI_API_KEY or GOOGLE_API_KEY "
            "to the backend .env file. Until then, I can share general guidance:\n\n"
            "• Start with an emergency fund (3-6 months expenses)\n"
            "• Consider SIP in mutual funds for long-term goals\n"
            "• Understand your risk tolerance before investing\n"
            "• Invest consistently—time in market matters more than timing the market\n\n"
            f"Your financial context: {context}"
        )
    }
    
    question_lower = user_question.lower()
    for key, response in fallback_responses.items():
        if key != "default" and key in question_lower:
            return response + DISCLAIMER
    
    return fallback_responses["default"] + DISCLAIMER
