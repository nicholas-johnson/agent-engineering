# Kerrick's warranty policy, written as code: the reference answer for every claim.
# The handbook says the same thing in words. data/build_cases.py and build_database.py use it.

from datetime import date

MODELS = {
    "KR 300": {"prefix": "K03", "carrier": (0.8, 2.4), "diameter": 40, "price": 2950},
    "KR 700": {"prefix": "K07", "carrier": (2.5, 5.9), "diameter": 65, "price": 6400},
    "KR 1200": {"prefix": "K12", "carrier": (6.0, 11.9), "diameter": 85, "price": 11800},
    "KR 2000": {"prefix": "K20", "carrier": (12.0, 19.9), "diameter": 115, "price": 19500},
    "KR 3500": {"prefix": "K35", "carrier": (20.0, 31.9), "diameter": 140, "price": 31000},
    "KR 5000": {"prefix": "K50", "carrier": (32.0, 45.0), "diameter": 160, "price": 46500},
}
TOOL_PRICES = {40: 95, 65: 180, 85: 290, 115: 520, 140: 780, 160: 1050}

SERVICE_EVERY = 500
WARRANTY_HOURS = 2000
TOOL_HOURS = 50
REFER_OVER = 5000


def diameter(part):
    return int(part[1:].split("-")[0])


def two_years_after(day):
    day = date.fromisoformat(day)
    return day.replace(year=day.year + 2, day=min(day.day, 28) if day.month == 2 else day.day)


def decide(claim, breaker, services, tool_steel):
    # Returns (decision, credit, rule): the rule is the one that decided it.
    low, high = MODELS[breaker["model"]]["carrier"]
    if not low <= breaker["carrier_weight_t"] <= high:
        return "reject", 0, "carrier"
    failed_at = claim["hours_at_failure"]
    last_service = max((s["hours"] for s in services if s["hours"] <= failed_at), default=0)
    if failed_at - last_service > SERVICE_EVERY:
        return "reject", 0, "service"
    if claim["part"] == "tool steel":
        if not tool_steel["genuine"]:
            return "reject", 0, "genuine"
        if failed_at - tool_steel["fitted_at_hours"] > TOOL_HOURS:
            return "reject", 0, "tool hours"
        credit = TOOL_PRICES[diameter(tool_steel["part"])]
    else:
        if date.fromisoformat(claim["opened_on"]) > two_years_after(breaker["sold_on"]):
            return "reject", 0, "age"
        if failed_at > WARRANTY_HOURS:
            return "reject", 0, "hours"
        credit = claim["quote_gbp"]
    if credit > REFER_OVER:
        return "refer", credit, "refer"
    return "approve", credit, "covered"
