/* generated from model.json - do not edit */
window.DOSELEARN_MODEL = {
 "reference_cases_synthetic": [
  {
   "age_months": 6,
   "weight_kg": 7,
   "sedation_days": 5,
   "benzo_mg_kg": 4,
   "opioid_mg_kg": 0.2,
   "clonidine_mg_kg": 0.07,
   "risk_category": 3,
   "pred_raw": {
    "total": 11.415793527398,
    "benzodiazepine": 5.35485236384812,
    "opioid": 7.50914584810629,
    "clonidine": 4.15235910324558
   },
   "aft_median": {
    "threshold_1_day": 5.19853732248395,
    "threshold_2_day": 4.39785467087407
   }
  },
  {
   "age_months": 0.5,
   "weight_kg": 3.5,
   "sedation_days": 3,
   "benzo_mg_kg": 0,
   "opioid_mg_kg": 0.08,
   "clonidine_mg_kg": 0.02,
   "risk_category": 2,
   "pred_raw": {
    "total": 0.217970079888319,
    "benzodiazepine": -1.64847471885873,
    "opioid": 0.958397993996902,
    "clonidine": -0.0836458167910115
   },
   "aft_median": {
    "threshold_1_day": 1.4758194513444,
    "threshold_2_day": 1.12127937074485
   }
  },
  {
   "age_months": 48,
   "weight_kg": 16,
   "sedation_days": 10,
   "benzo_mg_kg": 15,
   "opioid_mg_kg": 0.5,
   "clonidine_mg_kg": 0.3,
   "risk_category": 3,
   "pred_raw": {
    "total": 19.0785404056079,
    "benzodiazepine": 9.97700091722802,
    "opioid": 11.9719934817338,
    "clonidine": 6.47865927437021
   },
   "aft_median": {
    "threshold_1_day": 18.2470657568671,
    "threshold_2_day": 17.2311741844258
   }
  },
  {
   "age_months": 120,
   "weight_kg": 35,
   "sedation_days": 2,
   "benzo_mg_kg": 0,
   "opioid_mg_kg": 0.03,
   "clonidine_mg_kg": 0,
   "risk_category": 1,
   "pred_raw": {
    "total": 1.22064007679585,
    "benzodiazepine": -2.70430005799453,
    "opioid": 0.484417827778503,
    "clonidine": -2.51977366003569
   },
   "aft_median": {
    "threshold_1_day": 0.817375289785959,
    "threshold_2_day": 0.579129352473291
   }
  },
  {
   "age_months": 24,
   "weight_kg": 12,
   "sedation_days": 7,
   "benzo_mg_kg": 8,
   "opioid_mg_kg": 0.35,
   "clonidine_mg_kg": 0,
   "risk_category": 3,
   "pred_raw": {
    "total": 12.6883380468547,
    "benzodiazepine": 6.47145006388627,
    "opioid": 8.53317682667878,
    "clonidine": 0.285463638383898
   },
   "aft_median": {
    "threshold_1_day": 11.1127579778521,
    "threshold_2_day": 10.0027713837287
   }
  }
 ],
 "meta": {
  "name": "DoseLearn model export",
  "study": "PAIN: clonidine-based sedation protocol and prediction of sedation weaning duration (PAIN_cikk_v6)",
  "analysis_script": "PAIN_v3_analysis.R",
  "export_script": "export_doselearn_model.R",
  "exported": "2026-12-17",
  "R": "R version 4.6.2 (2026-10-29 ucrt)",
  "packages": {
   "pls": "2.9.0",
   "caret": "7.1.0",
   "survival": "3.8.12"
  },
  "privacy": "Aggregate model parameters and rounded cohort summaries (5th/50th/95th percentiles) only; no patient-level data. Reference cases are synthetic.",
  "intended_use": "Research use only. Predicts weaning duration under the practice of a single PICU; not a dosing recommendation; requires external validation."
 },
 "inputs": {
  "age_months": {
   "unit": "months",
   "transform": "lA = log(x + 1)"
  },
  "weight_kg": {
   "unit": "kg",
   "transform": "lW = log(x + 1)"
  },
  "sedation_days": {
   "unit": "days, duration of sedation before weaning",
   "transform": "lS = log(x + 1)"
  },
  "benzo_mg_kg": {
   "unit": "mg/kg midazolam equivalents, cumulative up to the start of weaning",
   "transform": "lB = log(x + 1)"
  },
  "opioid_mg_kg": {
   "unit": "mg/kg fentanyl equivalents, cumulative up to the start of weaning",
   "transform": "lO = log(100 * x + 1)"
  },
  "clonidine_mg_kg": {
   "unit": "mg/kg, cumulative up to the start of weaning",
   "transform": "lC = log(100 * x + 1)"
  },
  "risk_category": {
   "unit": "protocol weaning risk category 1/2/3",
   "transform": "Risk2 = (cat == 2), Risk3 = (cat == 3); reference 1"
  }
 },
 "formula": "pred = max(0, intercept + sum(coefficients[k] * transformed[k])), k in lA, lW, lS, lB, lO, lC, Risk2, Risk3",
 "predictor_definitions": {
  "lA": "log(age_months + 1)",
  "lW": "log(weight_kg + 1)",
  "lS": "log(sedation_days + 1)",
  "lB": "log(benzo_mg_kg + 1)",
  "lO": "log(100 * opioid_mg_kg + 1)",
  "lC": "log(100 * clonidine_mg_kg + 1)",
  "Risk2": "1 if risk category = 2 (moderate) else 0",
  "Risk3": "1 if risk category = 3 (high) else 0"
 },
 "models": {
  "total": {
   "id": "total",
   "label": "Total weaning duration",
   "outcome": {
    "column": "Actual_weaning_days",
    "scale": "raw days (not log)",
    "truncation": "predictions < 0 are set to 0"
   },
   "eligibility": "all children in the modeling cohort",
   "seed": 349,
   "n": 89,
   "ncomp": 2,
   "ncomp_tuning": "1-6, 5-fold CV (caret::train, RMSE), preProcess center+scale",
   "inner_cv_rmse_by_ncomp_full_cohort": {
    "ncomp_1": 6.062,
    "ncomp_2": 5.903,
    "ncomp_3": 6.032,
    "ncomp_4": 6.017,
    "ncomp_5": 6.05,
    "ncomp_6": 6.1
   },
   "intercept": -7.96760840583802,
   "coefficients": {
    "lA": 0.421719839875453,
    "lW": 0.580249231291408,
    "lS": 2.02431432131185,
    "lB": 1.64096557262652,
    "lO": 2.06485566346731,
    "lC": 1.06079081894004,
    "Risk2": -1.36679891860728,
    "Risk3": 2.59571020717757
   },
   "verification_max_abs_diff_vs_predict": 5.32907051820075e-15,
   "performance_cv": {
    "RMSE": 6.054,
    "RMSE_95CI": [
     4.77,
     7.27
    ],
    "MAE": 4.488,
    "MAE_95CI": [
     3.61,
     5.32
    ],
    "R2": 0.415,
    "R2_95CI": [
     0.3,
     0.55
    ],
    "bias_obs_minus_pred": -0.083,
    "calibration_slope": 0.931,
    "calibration_intercept": 0.664
   },
   "uncertainty": {
    "source": "out-of-fold predictions averaged over 10 repeats of 5-fold CV (negative predictions truncated at 0 as in the analysis)",
    "residual_definition": "observed - predicted, days",
    "residual_quantiles": {
     "q05": -7.49,
     "q10": -6.05,
     "q25": -3.78,
     "q50": -1.09,
     "q75": 2.56,
     "q90": 7.17,
     "q95": 11.63
    },
    "residual_sd": 6.011,
    "interval80_rule": "[max(0, pred + q10), pred + q90]",
    "interval80_empirical_coverage": 0.798,
    "heteroscedasticity": {
     "spearman_abs_resid_vs_pred": 0.255,
     "p_value": 0.016,
     "split_at_predicted_median_days": 11.17,
     "residual_quantiles_pred_below_median": {
      "q05": -7.14,
      "q10": -5.94,
      "q25": -3.34,
      "q50": -0.79,
      "q75": 3.52,
      "q90": 5.35,
      "q95": 7.55
     },
     "residual_sd_pred_below_median": 5.126,
     "residual_quantiles_pred_at_or_above_median": {
      "q05": -8.26,
      "q10": -6.04,
      "q25": -4.05,
      "q50": -1.32,
      "q75": 1.9,
      "q90": 10.77,
      "q95": 12.15
     },
     "residual_sd_pred_at_or_above_median": 6.821,
     "n_below": 44,
     "n_at_or_above": 45
    }
   },
   "cohort": {
    "n": 89,
    "predictors": [
     {
      "variable": "age_months",
      "p05": 0,
      "p50": 12,
      "p95": 161.6,
      "prop_zero": 0.101
     },
     {
      "variable": "weight_kg",
      "p05": 2.3,
      "p50": 9.5,
      "p95": 56,
      "prop_zero": 0
     },
     {
      "variable": "sedation_days",
      "p05": 2,
      "p50": 5,
      "p95": 14,
      "prop_zero": 0
     },
     {
      "variable": "benzo_mg_kg",
      "p05": 0,
      "p50": 4.19,
      "p95": 27.63,
      "prop_zero": 0.191
     },
     {
      "variable": "opioid_mg_kg",
      "p05": 0.042,
      "p50": 0.21,
      "p95": 0.666,
      "prop_zero": 0
     },
     {
      "variable": "clonidine_mg_kg",
      "p05": 0,
      "p50": 0.067,
      "p95": 0.374,
      "prop_zero": 0.157
     }
    ],
    "risk_category_counts": {
     "low_1": 7,
     "moderate_2": 18,
     "high_3": 64
    },
    "outcome_days": {
     "p05": 1,
     "p25": 4,
     "p50": 10,
     "p75": 14,
     "p95": 26,
     "mean": 10.64
    }
   },
   "performance_temporal_validation": {
    "n_train": 59,
    "n_test": 30,
    "RMSE": 4.487,
    "MAE": 3.839,
    "R2": 0.077,
    "bias": -2.073,
    "calibration_slope": 0.609
   },
   "comparators_cv": {
    "enet": {
     "RMSE": 5.989,
     "MAE": 4.39,
     "R2": 0.428,
     "bias": -0.038,
     "calibration_slope": 1.049
    },
    "null": {
     "RMSE": 7.933,
     "MAE": 6.133,
     "R2": -0.004,
     "bias": 0.001,
     "calibration_slope": -4.04
    },
    "ols": {
     "RMSE": 6.032,
     "MAE": 4.441,
     "R2": 0.419,
     "bias": -0.05,
     "calibration_slope": 0.908
    },
    "pls": {
     "RMSE": 6.054,
     "MAE": 4.488,
     "R2": 0.415,
     "bias": -0.083,
     "calibration_slope": 0.931
    },
    "protocol": {
     "RMSE": 12.112,
     "MAE": 9.888,
     "R2": -1.34,
     "bias": -9.438,
     "calibration_slope": 0.528
    },
    "rf": {
     "RMSE": 5.813,
     "MAE": 4.27,
     "R2": 0.461,
     "bias": -0.131,
     "calibration_slope": 1.046
    },
    "simple": {
     "RMSE": 6.587,
     "MAE": 4.893,
     "R2": 0.308,
     "bias": -0.02,
     "calibration_slope": 0.937
    }
   },
   "mae_reduction_pls_vs": {
    "null": [
     1.725,
     0.894,
     2.559
    ],
    "protocol": [
     5.48,
     3.661,
     7.196
    ],
    "simple": [
     0.464,
     -0.018,
     0.941
    ]
   },
   "subgroups_age": {
    "< 12 mo": {
     "n": 44,
     "MAE": 4.512,
     "RMSE": 6.035,
     "R2": 0.462
    },
    ">= 12 mo": {
     "n": 45,
     "MAE": 4.305,
     "RMSE": 5.92,
     "R2": 0.38
    }
   }
  },
  "benzodiazepine": {
   "id": "benzodiazepine",
   "label": "Benzodiazepine weaning duration",
   "outcome": {
    "column": "Benzo_weaning_day",
    "scale": "raw days (not log)",
    "truncation": "predictions < 0 are set to 0"
   },
   "eligibility": "children with Sedation_Benzo > 0 or Benzo_weaning_day > 0 (exposed before weaning or weaned of the drug)",
   "seed": 349,
   "n": 74,
   "ncomp": 3,
   "ncomp_tuning": "1-6, 5-fold CV (caret::train, RMSE), preProcess center+scale",
   "inner_cv_rmse_by_ncomp_full_cohort": {
    "ncomp_1": 4.999,
    "ncomp_2": 4.696,
    "ncomp_3": 4.621,
    "ncomp_4": 4.709,
    "ncomp_5": 4.715,
    "ncomp_6": 4.72
   },
   "intercept": -1.56480046124581,
   "coefficients": {
    "lA": -0.251647116790704,
    "lW": -0.193208626641602,
    "lS": 0.448654843624884,
    "lB": 3.6611182689409,
    "lO": 0.1924672871307,
    "lC": 0.410699454181647,
    "Risk2": -1.18710040474079,
    "Risk3": -0.325119040699309
   },
   "verification_max_abs_diff_vs_predict": 5.32907051820075e-15,
   "performance_cv": {
    "RMSE": 4.912,
    "RMSE_95CI": [
     3.74,
     5.88
    ],
    "MAE": 3.5,
    "MAE_95CI": [
     2.72,
     4.24
    ],
    "R2": 0.372,
    "R2_95CI": [
     0.19,
     0.54
    ],
    "bias_obs_minus_pred": -0.186,
    "calibration_slope": 0.919,
    "calibration_intercept": 0.316
   },
   "uncertainty": {
    "source": "out-of-fold predictions averaged over 10 repeats of 5-fold CV (negative predictions truncated at 0 as in the analysis)",
    "residual_definition": "observed - predicted, days",
    "residual_quantiles": {
     "q05": -5.68,
     "q10": -5.31,
     "q25": -3,
     "q50": -0.59,
     "q75": 1.67,
     "q90": 7.06,
     "q95": 9.18
    },
    "residual_sd": 4.873,
    "interval80_rule": "[max(0, pred + q10), pred + q90]",
    "interval80_empirical_coverage": 0.784,
    "heteroscedasticity": {
     "spearman_abs_resid_vs_pred": 0.136,
     "p_value": 0.25,
     "split_at_predicted_median_days": 6.21,
     "residual_quantiles_pred_below_median": {
      "q05": -5.5,
      "q10": -5.24,
      "q25": -3.8,
      "q50": -1.67,
      "q75": -0.09,
      "q90": 4.88,
      "q95": 8.37
     },
     "residual_sd_pred_below_median": 4.011,
     "residual_quantiles_pred_at_or_above_median": {
      "q05": -6.23,
      "q10": -5.26,
      "q25": -1.63,
      "q50": 0.18,
      "q75": 2.03,
      "q90": 7.75,
      "q95": 11.41
     },
     "residual_sd_pred_at_or_above_median": 5.528,
     "n_below": 37,
     "n_at_or_above": 37
    }
   },
   "cohort": {
    "n": 74,
    "predictors": [
     {
      "variable": "age_months",
      "p05": 0.2,
      "p50": 11.5,
      "p95": 159.2,
      "prop_zero": 0.054
     },
     {
      "variable": "weight_kg",
      "p05": 2.4,
      "p50": 9.6,
      "p95": 62.4,
      "prop_zero": 0
     },
     {
      "variable": "sedation_days",
      "p05": 2,
      "p50": 6,
      "p95": 15,
      "prop_zero": 0
     },
     {
      "variable": "benzo_mg_kg",
      "p05": 0.12,
      "p50": 5.77,
      "p95": 28.74,
      "prop_zero": 0.027
     },
     {
      "variable": "opioid_mg_kg",
      "p05": 0.061,
      "p50": 0.255,
      "p95": 0.677,
      "prop_zero": 0
     },
     {
      "variable": "clonidine_mg_kg",
      "p05": 0,
      "p50": 0.071,
      "p95": 0.409,
      "prop_zero": 0.149
     }
    ],
    "risk_category_counts": {
     "low_1": 4,
     "moderate_2": 14,
     "high_3": 56
    },
    "outcome_days": {
     "p05": 0,
     "p25": 0,
     "p50": 5,
     "p75": 10,
     "p95": 16.4,
     "mean": 6.03
    }
   }
  },
  "opioid": {
   "id": "opioid",
   "label": "Opioid weaning duration",
   "outcome": {
    "column": "Opiate_weaning_day",
    "scale": "raw days (not log)",
    "truncation": "predictions < 0 are set to 0"
   },
   "eligibility": "children with Sedation_Opiate > 0 or Opiate_weaning_day > 0 (exposed before weaning or weaned of the drug)",
   "seed": 415,
   "n": 89,
   "ncomp": 2,
   "ncomp_tuning": "1-6, 5-fold CV (caret::train, RMSE), preProcess center+scale",
   "inner_cv_rmse_by_ncomp_full_cohort": {
    "ncomp_1": 3.91,
    "ncomp_2": 3.857,
    "ncomp_3": 3.945,
    "ncomp_4": 3.99,
    "ncomp_5": 4,
    "ncomp_6": 4.003
   },
   "intercept": -4.26262824952308,
   "coefficients": {
    "lA": 0.128098062357609,
    "lW": 0.139382222515887,
    "lS": 1.59904712344768,
    "lB": 1.08668810001,
    "lO": 1.35361074784507,
    "lC": 0.497755775563212,
    "Risk2": -0.778332127082301,
    "Risk3": 1.46245241094073
   },
   "verification_max_abs_diff_vs_predict": 3.5527136788005e-15,
   "performance_cv": {
    "RMSE": 3.924,
    "RMSE_95CI": [
     2.95,
     4.88
    ],
    "MAE": 2.837,
    "MAE_95CI": [
     2.28,
     3.39
    ],
    "R2": 0.417,
    "R2_95CI": [
     0.28,
     0.57
    ],
    "bias_obs_minus_pred": -0.021,
    "calibration_slope": 0.933,
    "calibration_intercept": 0.452
   },
   "uncertainty": {
    "source": "out-of-fold predictions averaged over 10 repeats of 5-fold CV (negative predictions truncated at 0 as in the analysis)",
    "residual_definition": "observed - predicted, days",
    "residual_quantiles": {
     "q05": -5.41,
     "q10": -4.17,
     "q25": -2.28,
     "q50": -0.35,
     "q75": 1.74,
     "q90": 4.59,
     "q95": 5.78
    },
    "residual_sd": 3.917,
    "interval80_rule": "[max(0, pred + q10), pred + q90]",
    "interval80_empirical_coverage": 0.798,
    "heteroscedasticity": {
     "spearman_abs_resid_vs_pred": 0.289,
     "p_value": 0.0061,
     "split_at_predicted_median_days": 7.19,
     "residual_quantiles_pred_below_median": {
      "q05": -4.14,
      "q10": -3.69,
      "q25": -1.85,
      "q50": -0.05,
      "q75": 1.41,
      "q90": 3.52,
      "q95": 4.5
     },
     "residual_sd_pred_below_median": 2.673,
     "residual_quantiles_pred_at_or_above_median": {
      "q05": -6.02,
      "q10": -5.3,
      "q25": -2.76,
      "q50": -0.97,
      "q75": 1.97,
      "q90": 5.55,
      "q95": 7.54
     },
     "residual_sd_pred_at_or_above_median": 4.867,
     "n_below": 44,
     "n_at_or_above": 45
    }
   },
   "cohort": {
    "n": 89,
    "predictors": [
     {
      "variable": "age_months",
      "p05": 0,
      "p50": 12,
      "p95": 161.6,
      "prop_zero": 0.101
     },
     {
      "variable": "weight_kg",
      "p05": 2.3,
      "p50": 9.5,
      "p95": 56,
      "prop_zero": 0
     },
     {
      "variable": "sedation_days",
      "p05": 2,
      "p50": 5,
      "p95": 14,
      "prop_zero": 0
     },
     {
      "variable": "benzo_mg_kg",
      "p05": 0,
      "p50": 4.19,
      "p95": 27.63,
      "prop_zero": 0.191
     },
     {
      "variable": "opioid_mg_kg",
      "p05": 0.042,
      "p50": 0.21,
      "p95": 0.666,
      "prop_zero": 0
     },
     {
      "variable": "clonidine_mg_kg",
      "p05": 0,
      "p50": 0.067,
      "p95": 0.374,
      "prop_zero": 0.157
     }
    ],
    "risk_category_counts": {
     "low_1": 7,
     "moderate_2": 18,
     "high_3": 64
    },
    "outcome_days": {
     "p05": 1,
     "p25": 3,
     "p50": 6,
     "p75": 10,
     "p95": 17.6,
     "mean": 7.01
    }
   }
  },
  "clonidine": {
   "id": "clonidine",
   "label": "Clonidine weaning duration",
   "outcome": {
    "column": "Clonidin_weaning_day",
    "scale": "raw days (not log)",
    "truncation": "predictions < 0 are set to 0"
   },
   "eligibility": "children with Sedation_Clonidin > 0 or Clonidin_weaning_day > 0 (exposed before weaning or weaned of the drug)",
   "seed": 145,
   "n": 75,
   "ncomp": 6,
   "ncomp_tuning": "1-6, 5-fold CV (caret::train, RMSE), preProcess center+scale",
   "inner_cv_rmse_by_ncomp_full_cohort": {
    "ncomp_1": 3.028,
    "ncomp_2": 2.895,
    "ncomp_3": 2.794,
    "ncomp_4": 2.679,
    "ncomp_5": 2.66,
    "ncomp_6": 2.651
   },
   "intercept": -1.71275042833196,
   "coefficients": {
    "lA": 0.591075626568185,
    "lW": -0.153041996201909,
    "lS": -5.47351252770382,
    "lB": 0.0425441644223006,
    "lO": 2.10633395435004,
    "lC": 1.98644365658971,
    "Risk2": 2.3971104841821,
    "Risk3": 4.2284426207043
   },
   "verification_max_abs_diff_vs_predict": 3.5527136788005e-15,
   "performance_cv": {
    "RMSE": 2.794,
    "RMSE_95CI": [
     2.39,
     3.1
    ],
    "MAE": 2.329,
    "MAE_95CI": [
     1.97,
     2.63
    ],
    "R2": 0.261,
    "R2_95CI": [
     0.1,
     0.39
    ],
    "bias_obs_minus_pred": -0.117,
    "calibration_slope": 0.87,
    "calibration_intercept": 0.356
   },
   "uncertainty": {
    "source": "out-of-fold predictions averaged over 10 repeats of 5-fold CV (negative predictions truncated at 0 as in the analysis)",
    "residual_definition": "observed - predicted, days",
    "residual_quantiles": {
     "q05": -3.35,
     "q10": -3.18,
     "q25": -2.49,
     "q50": -0.53,
     "q75": 2.08,
     "q90": 3.99,
     "q95": 4.6
    },
    "residual_sd": 2.765,
    "interval80_rule": "[max(0, pred + q10), pred + q90]",
    "interval80_empirical_coverage": 0.787,
    "heteroscedasticity": {
     "spearman_abs_resid_vs_pred": 0.462,
     "p_value": 0.00003,
     "split_at_predicted_median_days": 3.78,
     "residual_quantiles_pred_below_median": {
      "q05": -2.65,
      "q10": -2.52,
      "q25": -1.39,
      "q50": -0.34,
      "q75": 1.27,
      "q90": 2.78,
      "q95": 3.66
     },
     "residual_sd_pred_below_median": 2.023,
     "residual_quantiles_pred_at_or_above_median": {
      "q05": -3.78,
      "q10": -3.35,
      "q25": -3.09,
      "q50": -1.69,
      "q75": 2.55,
      "q90": 4.45,
      "q95": 5.46
     },
     "residual_sd_pred_at_or_above_median": 3.36,
     "n_below": 37,
     "n_at_or_above": 38
    }
   },
   "cohort": {
    "n": 75,
    "predictors": [
     {
      "variable": "age_months",
      "p05": 0,
      "p50": 11,
      "p95": 144.6,
      "prop_zero": 0.12
     },
     {
      "variable": "weight_kg",
      "p05": 2.6,
      "p50": 9.5,
      "p95": 47.9,
      "prop_zero": 0
     },
     {
      "variable": "sedation_days",
      "p05": 2,
      "p50": 6,
      "p95": 14.9,
      "prop_zero": 0
     },
     {
      "variable": "benzo_mg_kg",
      "p05": 0,
      "p50": 4.25,
      "p95": 28.62,
      "prop_zero": 0.187
     },
     {
      "variable": "opioid_mg_kg",
      "p05": 0.054,
      "p50": 0.235,
      "p95": 0.677,
      "prop_zero": 0
     },
     {
      "variable": "clonidine_mg_kg",
      "p05": 0.012,
      "p50": 0.083,
      "p95": 0.406,
      "prop_zero": 0
     }
    ],
    "risk_category_counts": {
     "low_1": 4,
     "moderate_2": 14,
     "high_3": 57
    },
    "outcome_days": {
     "p05": 0,
     "p25": 1,
     "p50": 3,
     "p75": 5,
     "p95": 9.3,
     "mean": 3.52
    }
   }
  }
 },
 "protocol": {
  "risk_category_coding": {
   "1": "low",
   "2": "moderate",
   "3": "high",
   "model_coding": "dummy variables Risk2, Risk3; reference = 1 (low)"
  },
  "risk_category_rules": "Not coded in the analysis script. Manuscript: assigned on the basis of age, duration of sedation, cumulative drug doses and history of IWS or delirium (SDC 2, Table S1, to be provided). The app takes the category as a user input.",
  "planned_weaning_days_text": {
   "low": "1 day",
   "moderate": "5-15 days",
   "high": "10-30 days",
   "daily_reduction": "5-20% of the dose at the start of weaning"
  },
  "planned_weaning_days_used_in_audit": "per-patient column OldMethod_predicted_weaning_day (not a single fixed number per category)",
  "planned_by_category": {
   "1": {
    "n": 11,
    "planned_median": 1,
    "planned_min": 1,
    "planned_max": 1,
    "observed_median": 1,
    "ratio_observed_to_planned_median": 1,
    "n_shorter_than_planned": 0
   },
   "2": {
    "n": 20,
    "planned_median": 10,
    "planned_min": 5,
    "planned_max": 15,
    "observed_median": 4.5,
    "ratio_observed_to_planned_median": 0.5,
    "n_shorter_than_planned": 17
   },
   "3": {
    "n": 79,
    "planned_median": 20,
    "planned_min": 10,
    "planned_max": 30,
    "observed_median": 12,
    "ratio_observed_to_planned_median": 0.5,
    "n_shorter_than_planned": 73
   }
  },
  "audit_overall": {
   "n": 110,
   "planned_median": 20,
   "observed_median": 10,
   "mean_bias_obs_minus_planned": -8.973,
   "MAE": 9.882,
   "RMSE": 12.247,
   "R2": -0.848,
   "n_shorter": 90,
   "n_equal": 11,
   "n_longer": 9,
   "ratio_median": 0.5,
   "ratio_q1": 0.308,
   "ratio_q3": 0.85,
   "shorter_with_ge2_highWAT_days": 53
  },
  "protocol_schedule_cv_cohort": {
   "n": 89,
   "RMSE": 12.112,
   "MAE": 9.888,
   "R2": -1.34
  }
 },
 "censored_min_tolerated_model_exploratory": {
  "threshold_1_day": {
   "definition": "event = at least 1 day(s) with WAT-1 > 4 (observed duration ~ needed duration); otherwise left-censored (needed <= observed)",
   "n": 110,
   "n_event": 74,
   "distribution": "lognormal",
   "scale": 0.889535535075085,
   "log_scale": -0.117055823180014,
   "coefficients": {
    "(Intercept)": -2.0266418416541,
    "lA": 0.0703888311950912,
    "lS": -0.0840035756429079,
    "lB": 0.136250249599297,
    "lO": 1.13951424511457
   },
   "se": {
    "(Intercept)": 0.470148151964076,
    "lA": 0.0596678268571523,
    "lS": 0.355384886856985,
    "lB": 0.0953739883001758,
    "lO": 0.251321771979192
   },
   "p": {
    "(Intercept)": 0.0000163,
    "lA": 0.238,
    "lS": 0.813,
    "lB": 0.153,
    "lO": 0.00000579
   },
   "time_ratio": {
    "(Intercept)": 0.131777308004883,
    "lA": 1.07292528697868,
    "lS": 0.919427968543152,
    "lB": 1.14596863590673,
    "lO": 3.12524989101015
   },
   "predictors": {
    "lA": "log(age_months + 1)",
    "lS": "log(sedation_days + 1)",
    "lB": "log(benzo_mg_kg + 1)",
    "lO": "log(100 * opioid_mg_kg + 1)"
   },
   "prediction": "median minimum tolerated duration = exp(intercept + sum(coef * x)); quantile p: exp(lp + scale * qnorm(p))",
   "verification_max_abs_diff_median": 0,
   "fitted_median_summary": {
    "p25": 2.84,
    "p50": 5.65,
    "p75": 11.03
   }
  },
  "threshold_2_day": {
   "definition": "event = at least 2 day(s) with WAT-1 > 4 (observed duration ~ needed duration); otherwise left-censored (needed <= observed)",
   "n": 110,
   "n_event": 61,
   "distribution": "lognormal",
   "scale": 0.974476133544847,
   "log_scale": -0.0258552513094461,
   "coefficients": {
    "(Intercept)": -2.51782096066933,
    "lA": 0.070902553460614,
    "lS": -0.0495399195785595,
    "lB": 0.153497921744312,
    "lO": 1.21617959155501
   },
   "se": {
    "(Intercept)": 0.562300597761926,
    "lA": 0.0697719497787824,
    "lS": 0.406595240510655,
    "lB": 0.107244771210275,
    "lO": 0.292136179545024
   },
   "p": {
    "(Intercept)": 0.00000754,
    "lA": 0.31,
    "lS": 0.903,
    "lB": 0.152,
    "lO": 0.0000314
   },
   "time_ratio": {
    "(Intercept)": 0.0806351225556434,
    "lA": 1.07347661419025,
    "lS": 0.951667167225932,
    "lB": 1.16590536407014,
    "lO": 3.37427198043467
   },
   "predictors": {
    "lA": "log(age_months + 1)",
    "lS": "log(sedation_days + 1)",
    "lB": "log(benzo_mg_kg + 1)",
    "lO": "log(100 * opioid_mg_kg + 1)"
   },
   "prediction": "median minimum tolerated duration = exp(intercept + sum(coef * x)); quantile p: exp(lp + scale * qnorm(p))",
   "verification_max_abs_diff_median": 0,
   "fitted_median_summary": {
    "p25": 2.23,
    "p50": 4.67,
    "p75": 10.04
   }
  }
 }
};
