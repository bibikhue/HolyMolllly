"""Train the district baseline with month, previous-year count and visitor/growth lags."""
from model_common import run_experiment

if __name__ == "__main__":
    run_experiment("baseline")
