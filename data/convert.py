import pandas as pd

# Load Excel
df = pd.read_excel("medicines.xlsx")

# Clean column names (VERY important)
df.columns = [c.strip().lower().replace(" ", "_") for c in df.columns]

# Convert to JSON
df.to_json("medicines.json", orient="records", indent=2)

print("✅ JSON file created successfully!")