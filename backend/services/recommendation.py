from datetime import datetime


def calculate_age(dob_str):
    """Calculate age from a date string like YYYY-MM-DD."""
    try:
        dob = datetime.strptime(dob_str, "%Y-%m-%d")
        today = datetime.today()
        return today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
    except Exception:
        return 35  # default middle-age assumption


def get_recommendation(customer):
    """
    Rule-based AI lens recommendation engine.
    Considers: age, usage_pattern, budget, sphere power.
    """
    age = calculate_age(getattr(customer, "dob", ""))
    usage = getattr(customer, "usage_pattern", "general")
    budget = float(getattr(customer, "budget", 0.0))
    sphere = max(
        abs(getattr(customer, "right_eye_sphere", 0.0)),
        abs(getattr(customer, "left_eye_sphere", 0.0)),
    )

    lens_type = "single-vision"
    coating = "anti-reflective"
    tint = "clear"
    reason = []
    confidence = 0.70

    # Determine lens type by age
    if age >= 45:
        lens_type = "progressive"
        reason.append("Progressive lenses recommended for presbyopia (age >= 45)")
        confidence = 0.92
    elif sphere > 3.0:
        lens_type = "high-index"
        reason.append("High-index lenses for strong prescription (sphere > 3.0D)")
        confidence = 0.88
    else:
        reason.append("Single-vision lenses suitable for your prescription")

    # Tint/coating by usage
    if usage == "computer":
        coating = "blue-cut"
        reason.append("Blue-cut coating recommended for screen use")
        confidence = min(confidence + 0.05, 0.99)
    elif usage == "driving":
        tint = "photochromic"
        reason.append("Photochromic lenses adapt to outdoor conditions for driving")
        confidence = min(confidence + 0.04, 0.99)
    elif usage == "reading":
        lens_type = "reading" if age >= 40 else lens_type
        reason.append("Reading glasses optimized for near work")

    # Price suggestion based on budget
    if budget < 2000:
        frame_suggestion = "Acetate frame (affordable & durable)"
        price_range = "Rs. 800 - Rs. 1800"
    elif budget < 5000:
        frame_suggestion = "Metal frame (lightweight & stylish)"
        price_range = "Rs. 2000 - Rs. 4500"
    else:
        frame_suggestion = "Titanium or rimless frame (premium)"
        price_range = "Rs. 5000+"

    return {
        "recommended_lens_type": lens_type,
        "recommended_coating": coating,
        "recommended_tint": tint,
        "recommended_frame": frame_suggestion,
        "estimated_price_range": price_range,
        "confidence_score": round(confidence, 2),
        "reasons": reason,
        "customer_profile": {
            "age": age,
            "usage_pattern": usage,
            "budget": budget,
            "max_sphere": sphere,
        },
    }