from rapidfuzz import fuzz

COLUMN_TYPES = {
    "amount": ["amount", "amt", "value", "total", "kes"],
    "date": ["date", "transaction_date", "posting"],
    "reference": ["ref", "reference", "id", "transaction_id"]
}

def detect_columns(columns):
    detected = {}

    for col in columns:
        col_lower = col.lower()

        matched_type = "unknown"

        for key, keywords in COLUMN_TYPES.items():
            for word in keywords:
                if fuzz.ratio(col_lower, word) > 80:
                    matched_type = key
                    break

        detected[col] = matched_type

    return detected