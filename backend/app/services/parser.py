import pandas as pd
import io

def parse_excel(file_bytes):
    df = pd.read_excel(io.BytesIO(file_bytes))

    # Clean column names
    df.columns = df.columns.str.strip()

    return df