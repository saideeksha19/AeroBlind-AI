
import type {
  AblationPair,
  AtmosphericTarget,
  ExperimentRecord,
  ModelBenchmark,
  PipelineStage,
  SyntheticCovariates,
  SyntheticScenario,
  TargetId,
} from '../types/aeroblind';

export const REPOSITORY_LINKS = {
  github: 'https://github.com/saideeksha19/AeroBlind-AI',
  competition: 'https://www.kaggle.com/competitions/obscura/overview',
  devpost: 'https://obscura.devpost.com/',
} as const;

export const ATMOSPHERIC_TARGETS: AtmosphericTarget[] = [
  {
    id: 'CH4',
    formula: 'CH₄',
    name: 'Methane Enhancement',
    indicatorLabel: 'Methane-related indicator',
    unit: 'std. index (synthetic)',
    spectralContext: 'SWIR bands and vegetation-sensitive spectral ratios',
    researchContext: 'Standardized methane enhancement target; not a direct emissions measurement.',
    summary: 'A standardized indicator associated with methane enhancement in the research dataset.',
    accentHex: '#147D80',
    syntheticBaseline: 52,
    syntheticMin: 0,
    syntheticMax: 100,
    syntheticWeights: {
      spectralIndex: 0.42,
      thermalProxy: 0.18,
      windDispersion: -0.12,
      aerosolLoad: 0.16,
      cloudMasking: -0.12,
    },
  },
  {
    id: 'NO2',
    formula: 'NO₂',
    name: 'Nitrogen-dioxide-related indicator',
    indicatorLabel: 'Nitrogen dioxide indicator',
    unit: 'std. index (synthetic)',
    spectralContext: 'Visible and red-edge spectral response',
    researchContext: 'Standardized nitrogen dioxide target; not a calibrated atmospheric concentration.',
    summary: 'A standardized indicator associated with nitrogen dioxide patterns.',
    accentHex: '#648CA6',
    syntheticBaseline: 48,
    syntheticMin: 0,
    syntheticMax: 100,
    syntheticWeights: {
      spectralIndex: 0.30,
      thermalProxy: 0.12,
      windDispersion: -0.20,
      aerosolLoad: 0.22,
      cloudMasking: -0.16,
    },
  },
  {
    id: 'CO',
    formula: 'CO',
    name: 'Carbon Monoxide Enhancement',
    indicatorLabel: 'Carbon monoxide indicator',
    unit: 'std. index (synthetic)',
    spectralContext: 'Multiband reflectance and environmental context',
    researchContext: 'Standardized carbon monoxide target; not a direct concentration reading.',
    summary: 'A standardized indicator associated with carbon monoxide enhancement.',
    accentHex: '#B77942',
    syntheticBaseline: 45,
    syntheticMin: 0,
    syntheticMax: 100,
    syntheticWeights: {
      spectralIndex: 0.24,
      thermalProxy: 0.30,
      windDispersion: -0.18,
      aerosolLoad: 0.16,
      cloudMasking: -0.12,
    },
  },
  {
    id: 'AAI',
    formula: 'AAI',
    name: 'Absorbing Aerosol Index',
    indicatorLabel: 'Absorbing aerosol indicator',
    unit: 'std. index (synthetic)',
    spectralContext: 'UV-sensitive aerosol-related spectral context',
    researchContext: 'Standardized absorbing aerosol index target.',
    summary: 'An indicator associated with absorbing aerosol features in the research dataset.',
    accentHex: '#9B6A9E',
    syntheticBaseline: 50,
    syntheticMin: 0,
    syntheticMax: 100,
    syntheticWeights: {
      spectralIndex: 0.32,
      thermalProxy: 0.12,
      windDispersion: -0.10,
      aerosolLoad: 0.34,
      cloudMasking: -0.12,
    },
  },
  {
    id: 'FIRMS',
    formula: 'FIRMS',
    name: 'Fire and Flare Intensity',
    indicatorLabel: 'Fire-related indicator',
    unit: 'std. index (synthetic)',
    spectralContext: 'Thermal and shortwave-infrared context',
    researchContext: 'Standardized fire/flare intensity target; not a live fire detection feed.',
    summary: 'An indicator associated with fire and flare intensity in the research dataset.',
    accentHex: '#C16A45',
    syntheticBaseline: 35,
    syntheticMin: 0,
    syntheticMax: 100,
    syntheticWeights: {
      spectralIndex: 0.16,
      thermalProxy: 0.44,
      windDispersion: -0.08,
      aerosolLoad: 0.20,
      cloudMasking: -0.12,
    },
  },
];

export const TARGET_BY_ID = Object.fromEntries(
  ATMOSPHERIC_TARGETS.map((target) => [target.id, target])
) as Record<TargetId, AtmosphericTarget>;

export const RECORDED_BENCHMARKS: ModelBenchmark[] = [
  {
    id: 'exp01-et-tab',
    experimentCode: 'Exp 01',
    modelName: 'ExtraTrees',
    modality: 'Tabular',
    protocol: 'OOF',
    mcrmse: 0.95581,
    notes: 'Tabular baseline using environmental features.',
    caveat: 'Internal out-of-fold validation result; not a leaderboard score.',
  },
  {
    id: 'exp02-cb-tab',
    experimentCode: 'Exp 02',
    modelName: 'CatBoost',
    modality: 'Tabular',
    protocol: 'OOF',
    mcrmse: 0.95143,
    notes: 'CatBoost tabular baseline.',
    caveat: 'Internal out-of-fold validation result; not a leaderboard score.',
  },
  {
    id: 'exp06-et-multi',
    experimentCode: 'Exp 06',
    modelName: 'ExtraTrees',
    modality: 'Multimodal',
    protocol: 'OOF',
    mcrmse: 0.95105,
    notes: 'ExtraTrees with image-derived and environmental features.',
    caveat: 'Internal out-of-fold validation result.',
  },
  {
    id: 'exp07-cb-multi',
    experimentCode: 'Exp 07',
    modelName: 'CatBoost',
    modality: 'Multimodal',
    protocol: 'OOF',
    mcrmse: 0.93078,
    notes: 'CatBoost with image-derived and environmental features.',
    caveat: 'Internal out-of-fold validation result.',
  },
  {
    id: 'exp08-blend',
    experimentCode: 'Exp 08',
    modelName: 'Target-specific Ensemble Blend',
    modality: 'Ensemble Blend',
    protocol: 'OOF',
    mcrmse: 0.92399,
    notes: 'Exploratory target-specific blend.',
    caveat: 'Optimistic: blend weights were selected and evaluated on the same OOF predictions.',
  },
  {
    id: 'exp09-holdout',
    experimentCode: 'Exp 09',
    modelName: 'Target-specific Holdout Evaluation',
    modality: 'Ensemble Blend',
    protocol: 'Holdout',
    mcrmse: 0.86305,
    notes: 'Separate site-level holdout evaluation.',
    caveat: 'A separate holdout split; not directly comparable to the OOF results.',
  },
];

export const ABLATION_PAIRS: AblationPair[] = [
  {
    family: 'ExtraTrees',
    tabularExp: 'Exp 06 — tabular',
    multimodalExp: 'Exp 06 — multimodal',
    tabular: 0.97102,
    multimodal: 0.95105,
    delta: 0.95105 - 0.97102,
  },
  {
    family: 'CatBoost',
    tabularExp: 'Exp 07 — tabular',
    multimodalExp: 'Exp 07 — multimodal',
    tabular: 0.95874,
    multimodal: 0.93078,
    delta: 0.93078 - 0.95874,
  },
];

export const EXPERIMENTS_TIMELINE: ExperimentRecord[] = [
  {
    id: 'exp-01',
    number: '01',
    title: 'Tabular ExtraTrees Baseline',
    phase: 'Foundations',
    objective: 'Establish a tree-based baseline using environmental features.',
    method: 'ExtraTrees regression with site-aware out-of-fold validation.',
    validationInfo: 'Five-fold site-grouped OOF validation.',
    recordedMcrmse: '0.95581',
    mainFinding: 'Established the initial tabular benchmark.',
  },
  {
    id: 'exp-02',
    number: '02',
    title: 'Tabular CatBoost Baseline',
    phase: 'Foundations',
    objective: 'Evaluate gradient boosting as an alternative tabular baseline.',
    method: 'CatBoost regression with site-aware out-of-fold validation.',
    validationInfo: 'Five-fold site-grouped OOF validation.',
    recordedMcrmse: '0.95143',
    mainFinding: 'CatBoost improved on the initial tabular baseline.',
  },
  {
    id: 'exp-03',
    number: '03',
    title: 'Image Feature Exploration',
    phase: 'Foundations',
    objective: 'Explore image-derived features from multispectral satellite chips.',
    method: 'Feature extraction and exploratory analysis.',
    validationInfo: 'Exploratory research stage; no benchmark recorded here.',
    recordedMcrmse: null,
    mainFinding: 'Established the image-feature engineering direction.',
  },
  {
    id: 'exp-04',
    number: '04',
    title: 'Multimodal Feature Integration',
    phase: 'Foundations',
    objective: 'Combine image-derived features with environmental context.',
    method: 'Feature integration and preprocessing experiments.',
    validationInfo: 'Development stage; no benchmark recorded here.',
    recordedMcrmse: null,
    mainFinding: 'Prepared the multimodal feature representation.',
  },
  {
    id: 'exp-05',
    number: '05',
    title: 'Validation and Pipeline Refinement',
    phase: 'Foundations',
    objective: 'Refine the training and evaluation workflow.',
    method: 'Pipeline checks and validation refinement.',
    validationInfo: 'Development stage; no benchmark recorded here.',
    recordedMcrmse: null,
    mainFinding: 'Prepared the workflow for multimodal ablation.',
  },
  {
    id: 'exp-06',
    number: '06',
    title: 'Multimodal ExtraTrees',
    phase: 'Ablation',
    objective: 'Measure the effect of adding image-derived features to ExtraTrees.',
    method: 'ExtraTrees with multimodal features.',
    validationInfo: 'Five-fold site-grouped OOF validation.',
    recordedMcrmse: '0.95105',
    mainFinding: 'Improved on the tabular ExtraTrees baseline.',
  },
  {
    id: 'exp-07',
    number: '07',
    title: 'Multimodal CatBoost',
    phase: 'Ablation',
    objective: 'Measure the effect of multimodal features with CatBoost.',
    method: 'CatBoost with multimodal features.',
    validationInfo: 'Five-fold site-grouped OOF validation.',
    recordedMcrmse: '0.93078',
    mainFinding: 'Improved on the tabular CatBoost baseline.',
  },
  {
    id: 'exp-08',
    number: '08',
    title: 'Target-specific Ensemble Blend',
    phase: 'Validation',
    objective: 'Explore target-specific combinations of model predictions.',
    method: 'Weighted blend of selected model predictions.',
    validationInfo: 'OOF evaluation; weights selected on the same OOF predictions.',
    recordedMcrmse: '0.92399',
    mainFinding: 'Exploratory result; potentially optimistic due to in-OOF weight tuning.',
  },
  {
    id: 'exp-09',
    number: '09',
    title: 'Separate Site-level Holdout',
    phase: 'Validation',
    objective: 'Evaluate generalization on a separate geographic site split.',
    method: 'Site-level holdout evaluation.',
    validationInfo: 'Separate holdout protocol; not directly comparable to Exp 08.',
    recordedMcrmse: '0.86305',
    mainFinding: 'Recorded holdout result; reflects one separate site-level split.',
  },
  {
    id: 'exp-10',
    number: '10',
    title: 'Research Consolidation',
    phase: 'Validation',
    objective: 'Consolidate findings and document limitations.',
    method: 'Research review and reporting.',
    validationInfo: 'No additional benchmark recorded.',
    recordedMcrmse: null,
    mainFinding: 'Documented the final research boundaries and reproducibility notes.',
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'data',
    step: '01',
    shortLabel: 'Data',
    title: 'Satellite and Environmental Data',
    description: 'Start with co-located satellite image chips and environmental observations.',
    inputs: '14-band satellite chips and environmental tabular data',
    outputs: 'Aligned site-level observations',
    researchRationale: 'Preserves the relationship between image observations and site context.',
  },
  {
    id: 'preprocessing',
    step: '02',
    shortLabel: 'Prepare',
    title: 'Preprocessing and Quality Checks',
    description: 'Prepare input features and handle missing target measurements.',
    inputs: 'Aligned observations and partially available targets',
    outputs: 'Validated feature and target matrices',
    researchRationale: 'Missing target values represent unavailable measurements, not zero.',
  },
  {
    id: 'features',
    step: '03',
    shortLabel: 'Features',
    title: 'Multispectral Feature Extraction',
    description: 'Summarize spectral information into compact image-derived descriptors.',
    inputs: '14-band image patches',
    outputs: '67 extracted image features',
    researchRationale: 'Compact descriptors provide image context alongside tabular features.',
  },
  {
    id: 'training',
    step: '04',
    shortLabel: 'Train',
    title: 'Model Training',
    description: 'Train tree-based models using tabular and multimodal feature sets.',
    inputs: 'Prepared features and available target labels',
    outputs: 'ExtraTrees and CatBoost model predictions',
    researchRationale: 'Model families provide a basis for controlled modality comparisons.',
  },
  {
    id: 'validation',
    step: '05',
    shortLabel: 'Validate',
    title: 'Site-aware Validation',
    description: 'Evaluate using grouped site-level folds and a separate holdout.',
    inputs: 'Model predictions and site identifiers',
    outputs: 'OOF and holdout MCRMSE results',
    researchRationale: 'Grouping by site helps reduce spatial data leakage.',
  },
  {
    id: 'ensemble',
    step: '06',
    shortLabel: 'Ensemble',
    title: 'Target-specific Prediction Blend',
    description: 'Explore target-specific combinations of model predictions.',
    inputs: 'Selected model predictions for each target',
    outputs: 'Exploratory blended predictions',
    researchRationale: 'Target-specific weighting reflects different model behavior across indicators.',
  },
];

export const SYNTHETIC_SCENARIOS: SyntheticScenario[] = [
  {
    id: 'baseline',
    name: 'Baseline Conditions',
    regimeDescription: 'Balanced illustrative conditions for exploring the synthetic sensitivity model.',
    covariates: {
      spectralIndex: 54,
      thermalProxy: 50,
      windDispersion: 50,
      aerosolLoad: 45,
      cloudMasking: 25,
    },
  },
  {
    id: 'high-activity',
    name: 'Elevated Spectral Signal',
    regimeDescription: 'Higher spectral and thermal proxies with increased aerosol loading.',
    covariates: {
      spectralIndex: 78,
      thermalProxy: 72,
      windDispersion: 35,
      aerosolLoad: 75,
      cloudMasking: 20,
    },
  },
  {
    id: 'dispersed',
    name: 'High Dispersion',
    regimeDescription: 'Stronger illustrative wind dispersion with a comparatively clear observation.',
    covariates: {
      spectralIndex: 42,
      thermalProxy: 45,
      windDispersion: 85,
      aerosolLoad: 35,
      cloudMasking: 15,
    },
  },
  {
    id: 'cloud-obscured',
    name: 'Cloud-obscured Observation',
    regimeDescription: 'Increased cloud masking to explore wider illustrative uncertainty spreads.',
    covariates: {
      spectralIndex: 60,
      thermalProxy: 55,
      windDispersion: 45,
      aerosolLoad: 60,
      cloudMasking: 90,
    },
  },
];

export interface SyntheticDemoOutput {
  value: number;
  lowerBound: number;
  upperBound: number;
  spread: number;
  normalizedPosition: number;
  spreadStartPct: number;
  spreadWidthPct: number;
  featureProfile: {
    axis: string;
    value: number;
    impact: number;
  }[];
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const safeInput = (value: number) =>
  Number.isFinite(value) ? clamp(value, 0, 100) : 50;

export function computeSyntheticDemoOutput(
  target: AtmosphericTarget,
  input: SyntheticCovariates
): SyntheticDemoOutput {
  const min = Number.isFinite(target.syntheticMin) ? target.syntheticMin : 0;
  const max = Number.isFinite(target.syntheticMax)
    ? Math.max(min, target.syntheticMax)
    : min;
  const baseline = clamp(
    Number.isFinite(target.syntheticBaseline) ? target.syntheticBaseline : min,
    min,
    max
  );

  const covariates: SyntheticCovariates = {
    spectralIndex: safeInput(input.spectralIndex),
    thermalProxy: safeInput(input.thermalProxy),
    windDispersion: safeInput(input.windDispersion),
    aerosolLoad: safeInput(input.aerosolLoad),
    cloudMasking: safeInput(input.cloudMasking),
  };

  const weights = target.syntheticWeights;
  const weightedChange =
    ((covariates.spectralIndex - 50) * weights.spectralIndex +
      (covariates.thermalProxy - 50) * weights.thermalProxy +
      (covariates.windDispersion - 50) * weights.windDispersion +
      (covariates.aerosolLoad - 50) * weights.aerosolLoad +
      (covariates.cloudMasking - 50) * weights.cloudMasking) *
    0.35;

  const value = clamp(baseline + weightedChange, min, max);
  const range = max - min;
  const normalizedPosition =
    range > 0 ? clamp((value - min) / range, 0, 1) : 0.5;

  const spread = Math.min(
    range,
    Math.max(0, range * (0.06 + covariates.cloudMasking * 0.0012))
  );

  const lowerBound = clamp(value - spread / 2, min, max);
  const upperBound = clamp(value + spread / 2, min, max);
  const spreadStartPct = range > 0
    ? clamp(((lowerBound - min) / range) * 100, 0, 100)
    : 0;
  const spreadWidthPct = range > 0
    ? clamp(((upperBound - lowerBound) / range) * 100, 0, 100 - spreadStartPct)
    : 0;

  return {
    value,
    lowerBound,
    upperBound,
    spread: upperBound - lowerBound,
    normalizedPosition,
    spreadStartPct,
    spreadWidthPct,
    featureProfile: [
      {
        axis: 'Spectral',
        value: covariates.spectralIndex,
        impact: weights.spectralIndex,
      },
      {
        axis: 'Thermal',
        value: covariates.thermalProxy,
        impact: weights.thermalProxy,
      },
      {
        axis: 'Wind',
        value: covariates.windDispersion,
        impact: weights.windDispersion,
      },
      {
        axis: 'Aerosol',
        value: covariates.aerosolLoad,
        impact: weights.aerosolLoad,
      },
      {
        axis: 'Cloud',
        value: covariates.cloudMasking,
        impact: weights.cloudMasking,
      },
    ],
  };
}
