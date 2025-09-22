#!/usr/bin/env python3
"""
LY Discounts Mobile App - Python Flask Web Application
A fully interactive mobile web application with all features implemented.
"""

from flask import Flask, render_template, jsonify, request
import json
import requests
from datetime import datetime, timedelta
import random

app = Flask(__name__)

# Mock data for the application
MOCK_OFFERS = [
    {
        "id": "o1",
        "title": "20% off Pizza",
        "merchant": "Demo Pizza Place",
        "category": "Food",
        "discount": 20,
        "image": "🍕",
        "rating": 4.6,
        "distance": "1.2km",
        "timeLeft": "2h 30m",
        "description": "Delicious pizza with fresh ingredients. Valid for dine-in only.",
        "terms": "Cannot be combined with other offers. Valid until closing time.",
        "locations": ["Main Branch - Tripoli", "Benghazi Branch"],
        "saved": False
    },
    {
        "id": "o2",
        "title": "30% off Coffee",
        "merchant": "Coffee Corner",
        "category": "Beverage",
        "discount": 30,
        "image": "☕",
        "rating": 4.8,
        "distance": "0.8km",
        "timeLeft": "1h 15m",
        "description": "Premium coffee blends with free refills.",
        "terms": "Valid for all coffee drinks. No expiration.",
        "locations": ["Downtown Location"],
        "saved": False
    },
    {
        "id": "o3",
        "title": "50% off Movie Tickets",
        "merchant": "Cinema Plus",
        "category": "Entertainment",
        "discount": 50,
        "image": "🎬",
        "rating": 4.5,
        "distance": "2.1km",
        "timeLeft": "4h 20m",
        "description": "Watch the latest movies at half price.",
        "terms": "Valid for all showtimes. Excludes premium seats.",
        "locations": ["Cinema Plus - Tripoli", "Cinema Plus - Misrata"],
        "saved": False
    },
    {
        "id": "o4",
        "title": "40% off Fashion",
        "merchant": "Style Store",
        "category": "Shopping",
        "discount": 40,
        "image": "🛍️",
        "rating": 4.7,
        "distance": "1.5km",
        "timeLeft": "3h 45m",
        "description": "Latest fashion trends at amazing prices.",
        "terms": "Valid on all clothing items. Limited stock.",
        "locations": ["Style Store - Mall", "Style Store - Downtown"],
        "saved": False
    },
    {
        "id": "o5",
        "title": "25% off Beauty Products",
        "merchant": "Beauty Hub",
        "category": "Beauty",
        "discount": 25,
        "image": "💄",
        "rating": 4.9,
        "distance": "0.9km",
        "timeLeft": "5h 10m",
        "description": "Premium beauty and skincare products.",
        "terms": "Valid on all beauty products. Free consultation included.",
        "locations": ["Beauty Hub - Main Branch"],
        "saved": False
    }
]

CATEGORIES = [
    {"id": "all", "name": "All", "icon": "🌟"},
    {"id": "food", "name": "Food", "icon": "🍕"},
    {"id": "beverage", "name": "Beverage", "icon": "☕"},
    {"id": "shopping", "name": "Shopping", "icon": "🛍️"},
    {"id": "entertainment", "name": "Entertainment", "icon": "🎬"},
    {"id": "beauty", "name": "Beauty", "icon": "💄"},
    {"id": "fitness", "name": "Fitness", "icon": "💪"}
]

USER_PROFILE = {
    "name": "Demo User",
    "email": "demo@lydiscounts.com",
    "avatar": "👤",
    "totalSaved": "₺1,250",
    "offersUsed": 47,
    "savedOffers": 23,
    "language": "English",
    "notifications": True,
    "darkMode": False
}

@app.route('/')
def home():
    """Main mobile app interface"""
    return render_template('mobile_app.html', 
                         offers=MOCK_OFFERS, 
                         categories=CATEGORIES,
                         user=USER_PROFILE)

@app.route('/api/offers')
def get_offers():
    """API endpoint to get offers"""
    category = request.args.get('category', 'all')
    search = request.args.get('search', '')
    
    filtered_offers = MOCK_OFFERS.copy()
    
    if category != 'all':
        filtered_offers = [offer for offer in filtered_offers if offer['category'].lower() == category.lower()]
    
    if search:
        filtered_offers = [offer for offer in filtered_offers 
                          if search.lower() in offer['title'].lower() or 
                          search.lower() in offer['merchant'].lower()]
    
    return jsonify({
        "offers": filtered_offers,
        "total": len(filtered_offers)
    })

@app.route('/api/categories')
def get_categories():
    """API endpoint to get categories"""
    return jsonify(CATEGORIES)

@app.route('/api/offer/<offer_id>')
def get_offer_detail(offer_id):
    """API endpoint to get offer details"""
    offer = next((offer for offer in MOCK_OFFERS if offer['id'] == offer_id), None)
    if offer:
        return jsonify(offer)
    return jsonify({"error": "Offer not found"}), 404

@app.route('/api/save-offer', methods=['POST'])
def save_offer():
    """API endpoint to save/unsave an offer"""
    data = request.get_json()
    offer_id = data.get('offer_id')
    
    for offer in MOCK_OFFERS:
        if offer['id'] == offer_id:
            offer['saved'] = not offer['saved']
            return jsonify({"saved": offer['saved']})
    
    return jsonify({"error": "Offer not found"}), 404

@app.route('/api/saved-offers')
def get_saved_offers():
    """API endpoint to get saved offers"""
    saved_offers = [offer for offer in MOCK_OFFERS if offer['saved']]
    return jsonify({"offers": saved_offers, "total": len(saved_offers)})

@app.route('/api/redeem-offer', methods=['POST'])
def redeem_offer():
    """API endpoint to redeem an offer"""
    data = request.get_json()
    offer_id = data.get('offer_id')
    
    offer = next((offer for offer in MOCK_OFFERS if offer['id'] == offer_id), None)
    if offer:
        # Generate a mock QR code
        qr_code = f"LYD{random.randint(100000, 999999)}"
        return jsonify({
            "success": True,
            "qr_code": qr_code,
            "expires_in": "15 minutes",
            "message": "Show this QR code to the merchant"
        })
    
    return jsonify({"error": "Offer not found"}), 404

@app.route('/api/user/profile')
def get_user_profile():
    """API endpoint to get user profile"""
    return jsonify(USER_PROFILE)

@app.route('/api/user/update', methods=['POST'])
def update_user_profile():
    """API endpoint to update user profile"""
    data = request.get_json()
    
    if 'language' in data:
        USER_PROFILE['language'] = data['language']
    if 'notifications' in data:
        USER_PROFILE['notifications'] = data['notifications']
    if 'darkMode' in data:
        USER_PROFILE['darkMode'] = data['darkMode']
    
    return jsonify(USER_PROFILE)

@app.route('/api/search')
def search_offers():
    """API endpoint for search functionality"""
    query = request.args.get('q', '')
    category = request.args.get('category', 'all')
    
    results = MOCK_OFFERS.copy()
    
    if query:
        results = [offer for offer in results 
                  if query.lower() in offer['title'].lower() or 
                  query.lower() in offer['merchant'].lower() or
                  query.lower() in offer['description'].lower()]
    
    if category != 'all':
        results = [offer for offer in results if offer['category'].lower() == category.lower()]
    
    return jsonify({
        "results": results,
        "query": query,
        "total": len(results)
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000, debug=True)
