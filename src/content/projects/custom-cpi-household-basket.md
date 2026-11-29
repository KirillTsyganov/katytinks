---
title: "Custom CPI Household Basket"
tagline: "Calculates a personal inflation rate by weighting forecast CPI for each spending category by a household's own spending mix, instead of the national average basket."
stack: ["Python", "Flask", "Azure Functions", "statsmodels (ARIMA)", "pandas", "Bicep"]
infra: "Azure (Linux Function App + Linux App Service, Australia East)"
repo: "https://github.com/KirillTsyganov/custom_cpi_household_basket"
---

## Overview

Official CPI is based on an average household, which may not match any one household's spending. Users enter their quarterly spend across 11 ABS CPI categories in a Flask web app. The app calls an Azure Functions API for per-category quarter-on-quarter CPI forecasts and returns personal inflation, forecast and actual.

## Architecture

- **Frontend:** Flask with Jinja templates (`index`, `form`, `forecast`). The form is prefilled from `average_spend.csv` (weekly spend × 13) and uses session state for the user's name.
- **Backend & Data:** Python Azure Functions with `POST /forecast` and `GET /cpi_weights`. Pickled `statsmodels` ARIMA models are loaded from `artifacts/`. Features are built offline from the ABS REST API and FRED Brent/WTI crude oil CSVs.
- **Infrastructure:** Subscription-scoped Bicep (`main.bicep`) creates one resource group. It holds a Function App with Storage and App Insights, plus a Linux App Service on Python 3.11. Deployment is by bash scripts that zip the `app/` and `modeling/` directories and push them with the Azure CLI (`az functionapp deployment source config-zip`). No CI workflow is present.

## Engineering Highlights

- `train.py` fits one ARIMA(1,1,1) model per CPI group and serialises it. `ForecastModels` loads all of them once at module import and validates the file names against a basket-index map. Warm invocations reuse the loaded models.
- The personal inflation rate is the sum over categories of (category spend ÷ total spend) × category CPI. This is computed for the forecast and for last-quarter actuals, so the two can be compared side by side.