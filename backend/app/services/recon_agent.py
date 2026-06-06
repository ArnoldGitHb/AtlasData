def recon_preview(df, detected_columns):
    # Find first amount column
    amount_cols = [col for col, t in detected_columns.items() if t == "amount"]

    if not amount_cols:
        return {"message": "No amount column detected"}

    amount_col = amount_cols[0]

    # Simple insight instead of full matching (v1)
    total = df[amount_col].sum()
    count = df[amount_col].count()

    return {
        "amount_column": amount_col,
        "total_amount": float(total),
        "transaction_count": int(count)
    }