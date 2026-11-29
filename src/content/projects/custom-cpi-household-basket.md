---
title: "Custom CPI Household Basket"
tagline: "I built a personal inflation calculator that forecasts next-quarter Australian CPI by category and reweights it by my own household spending."
stack: ["Python", "Flask", "Azure Functions", "statsmodels (ARIMA)", "pandas", "Bicep"]
infra: "Azure (Flex Consumption Function App + Linux App Service, provisioned with Bicep)"
repo: "https://github.com/KirillTsyganov/custom_cpi_household_basket"
---

## Overview
I built this because the official CPI uses a national average basket, which rarely matches what an individual household actually spends. The system pulls ABS CPI data, trains a per-category forecasting model, and exposes the forecasts through a serverless API. A Flask web app takes a user's quarterly spending across 11 CPI groups and turns the forecasts into a personalised inflation rate.

## Architecture
- **Frontend:** Flask web app with Jinja templates (name entry, spending form pre-filled with average weekly spend × 13, and a forecast results page) plus a custom stylesheet.
- **Backend & Data:** Azure Functions (Python) with a `POST /forecast` endpoint and a `GET /cpi_weights` endpoint. Pickled `statsmodels` ARIMA models, one per CPI group, are loaded at startup. Data is ingested from the ABS API, with crude oil and FX series, into processed quarterly CSV feature sets.
- **Infrastructure:** Bicep templates deploy a subscription-scoped resource group containing a Flex Consumption Function App (Python 3.12, system-assigned identity, blob deployment container, Storage Blob Data Contributor role assignment, Application Insights) and a Linux App Service (F1 plan, Python 3.11, Gunicorn). Shell scripts handle infra provisioning and deployment.

## Engineering Highlights
- Wrote an `ABSData` API client and a data pipeline that fetches CPI series for all 11 main groups in two measures (quarter-on-quarter and year-on-year), keyed by ABS dimension strings and consolidated into tidy CSVs.
- Engineered quarterly and yearly percentage-change features from CPI, Brent/WTI crude oil, and AUD exchange-rate data (USD and TWI), then merged them on a calendar-quarter `PeriodIndex`.
- Trained an ARIMA(1,1,1) model per CPI group in a loop and serialised each as a `*_arima_model.pkl` artifact. A `ForecastModels` class maps basket indices to artifacts, validates model names, and loads them on demand to forecast one basket or all of them for N quarters.
- Computed the personal inflation rate as the spend-share-weighted sum of per-category forecast QoQ CPI, and compared it with last quarter's actual CPI, using official CPI weights served from the API.
- Used a modular Bicep layout (`main`, `function-app`, `webapp`) with managed identity for storage access in place of connection-string secrets in the deployment path.