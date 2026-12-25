// =========================================================
// Mr. Binschus Math & Physics: shared script for every page
// =========================================================
//
// THE COURSE LIST
// Everything on the site (header menus, home-page tiles, course
// timelines) is built from this one list.
//
// To add a lesson: find its unit below and add one line to "lessons", like
//   { id: "4-2-impulse", num: "4.2", title: "Impulse" },
// The "id" must match the lesson's folder name.
// A course with no lessons shows as "Coming soon" automatically.

const SITE = {
  courses: [
    {
      id: "ap-physics-1", name: "AP Physics 1", color: "--physics",
      units: [
        { n: 1, title: "Kinematics",
          pacing: "Block pacing: about 6 blocks (5 teaching days and a review day). Test day separate.",
          days: [{ l: ["1.1", "1.2"] }, { l: ["1-3-kinematic-equations"], note: "full block" }, { l: ["1-3-motion-graphs"] }, { l: ["1.4", "1-5-vector-components"] }, { l: ["1-5-projectile-motion"], note: "full block" }, { l: ["1-5-unit-1-review"], note: "Review" }],
          lessons: [
          { id: "1-1-scalars-and-vectors", num: "1.1", title: "Scalars and Vectors in One Dimension" },
          { id: "1-2-displacement-velocity-and-acceleration", num: "1.2", title: "Displacement, Velocity, and Acceleration" },
          { id: "1-3-kinematic-equations", num: "1.3", title: "The Kinematic Equations" },
          { id: "1-3-motion-graphs", num: "1.3", title: "Motion Graphs" },
          { id: "1-4-reference-frames-and-relative-motion", num: "1.4", title: "Reference Frames and Relative Motion" },
          { id: "1-5-vector-components", num: "1.5", title: "Vector Components" },
          { id: "1-5-projectile-motion", num: "1.5", title: "Projectile Motion" },
          { id: "1-5-unit-1-review", num: "1.1–1.5", title: "Unit 1 Review: Kinematics" },
        ] },
        { n: 2, title: "Force and Translational Dynamics",
          pacing: "Block pacing: about 10 blocks (9 teaching days and a review day). Test day separate.",
          days: [{ l: ["2.1"] }, { l: ["2.2", "2.3"] }, { l: ["2.4"] }, { l: ["2-5-newtons-second-law"], note: "full block" }, { l: ["2-5-connected-objects"] }, { l: ["2.6"] }, { l: ["2.7", "2.8"] }, { l: ["2-9-centripetal-acceleration"] }, { l: ["2-9-circular-forces"], note: "full block" }, { l: ["2-9-unit-2-review"], note: "Review" }],
          lessons: [
          { id: "2-1-systems-and-center-of-mass", num: "2.1", title: "Systems and Center of Mass" },
          { id: "2-2-forces-and-free-body-diagrams", num: "2.2", title: "Forces and Free-Body Diagrams" },
          { id: "2-3-newtons-third-law", num: "2.3", title: "Newton’s Third Law" },
          { id: "2-4-newtons-first-law", num: "2.4", title: "Newton’s First Law" },
          { id: "2-5-newtons-second-law", num: "2.5", title: "Newton’s Second Law" },
          { id: "2-5-connected-objects", num: "2.5", title: "Connected Objects" },
          { id: "2-6-gravitational-force", num: "2.6", title: "Gravitational Force" },
          { id: "2-7-kinetic-and-static-friction", num: "2.7", title: "Kinetic and Static Friction" },
          { id: "2-8-spring-forces", num: "2.8", title: "Spring Forces" },
          { id: "2-9-centripetal-acceleration", num: "2.9", title: "Circular Motion: Centripetal Acceleration" },
          { id: "2-9-circular-forces", num: "2.9", title: "Circular Motion: Forces" },
          { id: "2-9-unit-2-review", num: "2.1–2.9", title: "Unit 2 Review: Force and Translational Dynamics" },
        ] },
        { n: 3, title: "Work, Energy, and Power",
          pacing: "Block pacing: about 5 blocks (4 teaching days and a review day). Test day separate.",
          days: [{ l: ["3.1", "3.2"] }, { l: ["3.3"] }, { l: ["3.4"], note: "full block" }, { l: ["3.5"] }, { l: ["3-5-unit-3-review"], note: "Review" }],
          lessons: [
          { id: "3-1-translational-kinetic-energy", num: "3.1", title: "Translational Kinetic Energy" },
          { id: "3-2-work", num: "3.2", title: "Work" },
          { id: "3-3-potential-energy", num: "3.3", title: "Potential Energy" },
          { id: "3-4-conservation-of-energy", num: "3.4", title: "Conservation of Energy" },
          { id: "3-5-power", num: "3.5", title: "Power" },
          { id: "3-5-unit-3-review", num: "3.1–3.5", title: "Unit 3 Review: Work, Energy, and Power" },
        ] },
        { n: 4, title: "Linear Momentum",
          pacing: "Block pacing: about 5 blocks (4 teaching days and a review day). Test day separate.",
          days: [{ l: ["4.1"] }, { l: ["4.2"] }, { l: ["4.3"] }, { l: ["4.4"] }, { l: ["4-4-unit-4-review"], note: "Review" }],
          lessons: [
          { id: "4-1-momentum", num: "4.1", title: "Linear Momentum" },
          { id: "4-2-impulse", num: "4.2", title: "Change in Momentum and Impulse" },
          { id: "4-3-conservation", num: "4.3", title: "Conservation of Linear Momentum" },
          { id: "4-4-collisions", num: "4.4", title: "Elastic and Inelastic Collisions" },
          { id: "4-4-unit-4-review", num: "4.1–4.4", title: "Unit 4 Review: Linear Momentum" },
        ] },
        { n: 5, title: "Torque and Rotational Dynamics",
          pacing: "Block pacing: about 7 blocks (6 teaching days and a review day). Test day separate.",
          days: [{ l: ["5.1"] }, { l: ["5.2"] }, { l: ["5.3"] }, { l: ["5.4"] }, { l: ["5.5"] }, { l: ["5.6"] }, { l: ["5-6-unit-5-review"], note: "Review" }],
          lessons: [
          { id: "5-1-rotational-kinematics", num: "5.1", title: "Rotational Kinematics" },
          { id: "5-2-linear-and-rotational", num: "5.2", title: "Connecting Linear and Rotational Motion" },
          { id: "5-3-torque", num: "5.3", title: "Torque" },
          { id: "5-4-rotational-inertia", num: "5.4", title: "Rotational Inertia" },
          { id: "5-5-rotational-equilibrium", num: "5.5", title: "Rotational Equilibrium and Newton’s First Law in Rotational Form" },
          { id: "5-6-newtons-second-law-rotational", num: "5.6", title: "Newton’s Second Law in Rotational Form" },
          { id: "5-6-unit-5-review", num: "5.1–5.6", title: "Unit 5 Review: Torque and Rotational Dynamics" },
        ] },
        { n: 6, title: "Energy and Momentum of Rotating Systems",
          pacing: "Block pacing: about 6 blocks (5 teaching days and a review day). Test day separate.",
          days: [{ l: ["6.1", "6.2"] }, { l: ["6.3"] }, { l: ["6.4"] }, { l: ["6.5"] }, { l: ["6.6"] }, { l: ["6-6-unit-6-review"], note: "Review" }],
          lessons: [
          { id: "6-1-rotational-kinetic-energy", num: "6.1", title: "Rotational Kinetic Energy" },
          { id: "6-2-torque-and-work", num: "6.2", title: "Torque and Work" },
          { id: "6-3-angular-momentum-and-impulse", num: "6.3", title: "Angular Momentum and Angular Impulse" },
          { id: "6-4-conservation-of-angular-momentum", num: "6.4", title: "Conservation of Angular Momentum" },
          { id: "6-5-rolling", num: "6.5", title: "Rolling" },
          { id: "6-6-orbiting-satellites", num: "6.6", title: "Motion of Orbiting Satellites" },
          { id: "6-6-unit-6-review", num: "6.1–6.6", title: "Unit 6 Review: Energy and Momentum of Rotating Systems" },
        ] },
        { n: 7, title: "Oscillations",
          pacing: "Block pacing: about 4 blocks. Test day separate.",
          days: [{ l: ["7.1"] }, { l: ["7.2"] }, { l: ["7.3"] }, { l: ["7.4", "7-4-unit-7-review"], note: "plus review" }],
          lessons: [
          { id: "7-1-defining-shm", num: "7.1", title: "Defining Simple Harmonic Motion" },
          { id: "7-2-frequency-and-period-of-shm", num: "7.2", title: "Frequency and Period of SHM" },
          { id: "7-3-representing-and-analyzing-shm", num: "7.3", title: "Representing and Analyzing SHM" },
          { id: "7-4-energy-of-simple-harmonic-oscillators", num: "7.4", title: "Energy of Simple Harmonic Oscillators" },
          { id: "7-4-unit-7-review", num: "7.1–7.4", title: "Unit 7 Review: Oscillations" },
        ] },
        { n: 8, title: "Fluids",
          pacing: "Block pacing: about 5 blocks. Test day separate.",
          days: [{ l: ["8.1"] }, { l: ["8.2"] }, { l: ["8.3"] }, { l: ["8-4-flow-and-continuity"] }, { l: ["8-4-bernoulli", "8-4-unit-8-review"], note: "plus review" }],
          lessons: [
          { id: "8-1-internal-structure-and-density", num: "8.1", title: "Internal Structure and Density" },
          { id: "8-2-pressure", num: "8.2", title: "Pressure" },
          { id: "8-3-fluids-and-newtons-laws", num: "8.3", title: "Fluids and Newton’s Laws" },
          { id: "8-4-flow-and-continuity", num: "8.4", title: "Flow Rate and Continuity" },
          { id: "8-4-bernoulli", num: "8.4", title: "Bernoulli’s Equation" },
          { id: "8-4-unit-8-review", num: "8.1–8.4", title: "Unit 8 Review: Fluids" },
        ] },
      ],
    },
    { id: "ap-calc", name: "AP Calculus AB / BC", color: "--calc", units: [
      { n: 1, title: "Limits and Continuity",
        pacing: "Block pacing: about 9 blocks. Test day separate.",
        days: [{ l: ["1.1", "1.2"] }, { l: ["1.3", "1.4"] }, { l: ["1.5", "1.6"] }, { l: ["1.7", "1.8"] }, { l: ["1.9", "1.10"] },
               { l: ["1.11", "1.12"] }, { l: ["1.13", "1.14"] }, { l: ["1.15", "1.16"] }, { l: ["1-9-unit-1-review-1", "1-16-unit-1-review-2"], note: "Review" }],
        lessons: [
        { id: "1-1-change-at-an-instant", num: "1.1", title: "Introducing Calculus: Can Change Occur at an Instant?" },
        { id: "1-2-limit-notation", num: "1.2", title: "Defining Limits and Using Limit Notation" },
        { id: "1-3-limits-from-graphs", num: "1.3", title: "Estimating Limit Values from Graphs" },
        { id: "1-4-limits-from-tables", num: "1.4", title: "Estimating Limit Values from Tables" },
        { id: "1-5-algebraic-properties", num: "1.5", title: "Determining Limits Using Algebraic Properties of Limits" },
        { id: "1-6-algebraic-manipulation", num: "1.6", title: "Determining Limits Using Algebraic Manipulation" },
        { id: "1-7-selecting-procedures", num: "1.7", title: "Selecting Procedures for Determining Limits" },
        { id: "1-8-squeeze-theorem", num: "1.8", title: "Determining Limits Using the Squeeze Theorem" },
        { id: "1-9-multiple-representations", num: "1.9", title: "Connecting Multiple Representations of Limits" },
        { id: "1-9-unit-1-review-1", num: "1.1–1.9", title: "Unit 1 Review 1: Rates, Limits, and the Squeeze Theorem" },
        { id: "1-10-types-of-discontinuities", num: "1.10", title: "Exploring Types of Discontinuities" },
        { id: "1-11-continuity-at-a-point", num: "1.11", title: "Defining Continuity at a Point" },
        { id: "1-12-continuity-over-an-interval", num: "1.12", title: "Confirming Continuity over an Interval" },
        { id: "1-13-removing-discontinuities", num: "1.13", title: "Removing Discontinuities" },
        { id: "1-14-infinite-limits", num: "1.14", title: "Connecting Infinite Limits and Vertical Asymptotes" },
        { id: "1-15-limits-at-infinity", num: "1.15", title: "Connecting Limits at Infinity and Horizontal Asymptotes" },
        { id: "1-16-intermediate-value-theorem", num: "1.16", title: "Working with the Intermediate Value Theorem (IVT)" },
        { id: "1-16-unit-1-review-2", num: "1.10–1.16", title: "Unit 1 Review 2: Continuity, Asymptotes, and the IVT" },
      ] },
      { n: 2, title: "Differentiation: Definition and Fundamental Properties",
        pacing: "Block pacing: about 5 blocks. Test day separate.",
        days: [{ l: ["2.1", "2.2"] }, { l: ["2.3", "2.4"] }, { l: ["2.5", "2.6", "2.7"] }, { l: ["2.8", "2.9"] }, { l: ["2.10", "2-10-unit-2-review"], note: "plus review" }],
        lessons: [
        { id: "2-1-average-and-instantaneous-rates", num: "2.1", title: "Defining Average and Instantaneous Rates of Change at a Point" },
        { id: "2-2-defining-the-derivative", num: "2.2", title: "Defining the Derivative of a Function and Using Derivative Notation" },
        { id: "2-3-estimating-derivatives", num: "2.3", title: "Estimating Derivatives of a Function at a Point" },
        { id: "2-4-differentiability-and-continuity", num: "2.4", title: "Connecting Differentiability and Continuity: Determining When Derivatives Do and Do Not Exist" },
        { id: "2-5-power-rule", num: "2.5", title: "Applying the Power Rule" },
        { id: "2-6-constant-sum-difference-rules", num: "2.6", title: "Derivative Rules: Constant, Sum, Difference, and Constant Multiple" },
        { id: "2-7-trig-exponential-log", num: "2.7", title: "Derivatives of cos x, sin x, eˣ, and ln x" },
        { id: "2-8-product-rule", num: "2.8", title: "The Product Rule" },
        { id: "2-9-quotient-rule", num: "2.9", title: "The Quotient Rule" },
        { id: "2-10-other-trig-derivatives", num: "2.10", title: "Finding the Derivatives of Tangent, Cotangent, Secant, and Cosecant Functions" },
        { id: "2-10-unit-2-review", num: "2.1–2.10", title: "Unit 2 Review: Derivative Definition and Rules" },
      ] },
      { n: 3, title: "Differentiation: Composite, Implicit, and Inverse Functions",
        pacing: "Block pacing: about 4 blocks. Test day separate.",
        days: [{ l: ["3.1"], note: "full block" }, { l: ["3.2", "3.3"] }, { l: ["3.4", "3.5"] }, { l: ["3.6", "3-6-unit-3-review"], note: "plus review" }],
        lessons: [
        { id: "3-1-chain-rule", num: "3.1", title: "The Chain Rule" },
        { id: "3-2-implicit-differentiation", num: "3.2", title: "Implicit Differentiation" },
        { id: "3-3-inverse-functions", num: "3.3", title: "Differentiating Inverse Functions" },
        { id: "3-4-inverse-trig-functions", num: "3.4", title: "Differentiating Inverse Trigonometric Functions" },
        { id: "3-5-selecting-procedures", num: "3.5", title: "Selecting Procedures for Calculating Derivatives" },
        { id: "3-6-higher-order-derivatives", num: "3.6", title: "Calculating Higher-Order Derivatives" },
        { id: "3-6-unit-3-review", num: "3.1–3.6", title: "Unit 3 Review: Chain, Implicit, and Inverse Derivatives" },
      ] },
      { n: 4, title: "Contextual Applications of Differentiation",
        pacing: "Block pacing: about 5 blocks (4 teaching days and a review day). Test day separate.",
        days: [{ l: ["4.1", "4.3"] }, { l: ["4.2"], note: "full block" }, { l: ["4.4", "4.5"] }, { l: ["4.6", "4.7"] }, { l: ["4-7-unit-4-review"], note: "Review" }],
        lessons: [
        { id: "4-1-meaning-in-context", num: "4.1", title: "Interpreting the Meaning of the Derivative in Context" },
        { id: "4-2-straight-line-motion", num: "4.2", title: "Straight-Line Motion: Connecting Position, Velocity, and Acceleration" },
        { id: "4-3-rates-in-other-contexts", num: "4.3", title: "Rates of Change in Applied Contexts Other Than Motion" },
        { id: "4-4-intro-related-rates", num: "4.4", title: "Introduction to Related Rates" },
        { id: "4-5-solving-related-rates", num: "4.5", title: "Solving Related Rates Problems" },
        { id: "4-6-local-linearity", num: "4.6", title: "Approximating Values of a Function Using Local Linearity and Linearization" },
        { id: "4-7-lhospitals-rule", num: "4.7", title: "Using L'Hospital's Rule for Determining Limits of Indeterminate Forms" },
        { id: "4-7-unit-4-review", num: "4.1–4.7", title: "Unit 4 Review: Derivatives in Context" },
      ] },
      { n: 5, title: "Analytical Applications of Differentiation",
        pacing: "Block pacing: about 7 blocks. Test day separate.",
        days: [{ l: ["5.1", "5.2"], note: "5.2 through slide 9" }, { l: ["5.3", "5.4"], note: "starts with 5.2 slide 10, Critical Points" }, { l: ["5.5", "5.6"] }, { l: ["5.7", "5.8"] },
               { l: ["5.9"], note: "full block" }, { l: ["5.10", "5.11"] }, { l: ["5.12", "5-8-unit-5-review-1", "5-12-unit-5-review-2"], note: "plus review" }],
        lessons: [
        { id: "5-1-mean-value-theorem", num: "5.1", title: "Using the Mean Value Theorem" },
        { id: "5-2-extreme-value-theorem", num: "5.2", title: "Extreme Value Theorem, Global Versus Local Extrema, and Critical Points" },
        { id: "5-3-increasing-decreasing", num: "5.3", title: "Determining Intervals on Which a Function Is Increasing or Decreasing" },
        { id: "5-4-first-derivative-test", num: "5.4", title: "Using the First Derivative Test to Determine Relative (Local) Extrema" },
        { id: "5-5-candidates-test", num: "5.5", title: "Using the Candidates Test to Determine Absolute (Global) Extrema" },
        { id: "5-6-concavity", num: "5.6", title: "Determining Concavity of Functions over Their Domains" },
        { id: "5-7-second-derivative-test", num: "5.7", title: "Using the Second Derivative Test to Determine Extrema" },
        { id: "5-8-sketching-graphs", num: "5.8", title: "Sketching Graphs of Functions and Their Derivatives" },
        { id: "5-8-unit-5-review-1", num: "5.1–5.8", title: "Unit 5 Review 1: Theorems, Extrema, and Concavity" },
        { id: "5-9-connecting-f-fp-fpp", num: "5.9", title: "Connecting a Function, Its First Derivative, and Its Second Derivative" },
        { id: "5-10-intro-optimization", num: "5.10", title: "Introduction to Optimization Problems" },
        { id: "5-11-solving-optimization", num: "5.11", title: "Solving Optimization Problems" },
        { id: "5-12-implicit-relations", num: "5.12", title: "Exploring Behaviors of Implicit Relations" },
        { id: "5-12-unit-5-review-2", num: "5.9–5.12", title: "Unit 5 Review 2: Graphs, Optimization, and Implicit Curves" },
      ] },
      { n: 6, title: "Integration and Accumulation of Change",
        pacing: "Block pacing: about 8 blocks for AB, 10 with the BC topics. Test day separate.", dayCount: "8 Days (BC: 10)",
        days: [{ l: ["6.1", "6.2"] }, { l: ["6.3", "6.4"] }, { l: ["6.5", "6.6"] }, { l: ["6.7"], note: "full block" }, { l: ["6.8"] },
               { l: ["6.9"], note: "full block" }, { l: ["6.10"] }, { l: ["6.11", "6.12"], note: "BC only" }, { l: ["6.13"], note: "BC only" }, { l: ["6.14", "6-7-unit-6-review-1", "6-14-unit-6-review-2"], note: "plus review" }],
        lessons: [
        { id: "6-1-accumulations-of-change", num: "6.1", title: "Exploring Accumulations of Change" },
        { id: "6-2-riemann-sums", num: "6.2", title: "Approximating Areas with Riemann Sums" },
        { id: "6-3-summation-notation", num: "6.3", title: "Riemann Sums, Summation Notation, and Definite Integral Notation" },
        { id: "6-4-ftc-accumulation", num: "6.4", title: "The Fundamental Theorem of Calculus and Accumulation Functions" },
        { id: "6-5-behavior-of-accumulation", num: "6.5", title: "Interpreting the Behavior of Accumulation Functions Involving Area" },
        { id: "6-6-properties-of-integrals", num: "6.6", title: "Applying Properties of Definite Integrals" },
        { id: "6-7-evaluating-definite-integrals", num: "6.7", title: "The Fundamental Theorem of Calculus and Definite Integrals" },
        { id: "6-7-unit-6-review-1", num: "6.1–6.7", title: "Unit 6 Review 1: Riemann Sums and the Fundamental Theorem" },
        { id: "6-8-antiderivative-rules", num: "6.8", title: "Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation" },
        { id: "6-9-substitution", num: "6.9", title: "Integrating Using Substitution" },
        { id: "6-10-long-division-completing-square", num: "6.10", title: "Integrating Functions Using Long Division and Completing the Square" },
        { id: "6-11-integration-by-parts", num: "6.11", title: "Integrating Using Integration by Parts (BC only)" },
        { id: "6-12-partial-fractions", num: "6.12", title: "Integrating Using Linear Partial Fractions (BC only)" },
        { id: "6-13-improper-integrals", num: "6.13", title: "Evaluating Improper Integrals (BC only)" },
        { id: "6-14-selecting-techniques", num: "6.14", title: "Selecting Techniques for Antidifferentiation" },
        { id: "6-14-unit-6-review-2", num: "6.8–6.14", title: "Unit 6 Review 2: Antiderivatives and Integration Techniques" },
      ] },
      { n: 7, title: "Differential Equations",
        pacing: "Block pacing: about 4 blocks for AB, 6 with the BC topics. Test day separate.", dayCount: "4 Days (BC: 6)",
        days: [{ l: ["7.1", "7.2"] }, { l: ["7.3", "7.4"] }, { l: ["7.6", "7.7"] }, { l: ["7.8"], note: "AB: plus review" }, { l: ["7.5", "7.9"], note: "BC only" },
               { l: ["7-9-unit-7-review"], note: "Review (BC only)" }],
        lessons: [
        { id: "7-1-modeling-situations", num: "7.1", title: "Modeling Situations with Differential Equations" },
        { id: "7-2-verifying-solutions", num: "7.2", title: "Verifying Solutions for Differential Equations" },
        { id: "7-3-sketching-slope-fields", num: "7.3", title: "Sketching Slope Fields" },
        { id: "7-4-reasoning-slope-fields", num: "7.4", title: "Reasoning Using Slope Fields" },
        { id: "7-5-eulers-method", num: "7.5", title: "Approximating Solutions Using Euler's Method (BC only)" },
        { id: "7-6-general-solutions", num: "7.6", title: "Finding General Solutions Using Separation of Variables" },
        { id: "7-7-particular-solutions", num: "7.7", title: "Finding Particular Solutions Using Initial Conditions and Separation of Variables" },
        { id: "7-8-exponential-models", num: "7.8", title: "Exponential Models with Differential Equations" },
        { id: "7-9-logistic-models", num: "7.9", title: "Logistic Models with Differential Equations (BC only)" },
        { id: "7-9-unit-7-review", num: "7.1–7.9", title: "Unit 7 Review: Differential Equations" },
      ] },
      { n: 8, title: "Applications of Integration",
        pacing: "Block pacing: about 8 blocks. Test day separate.",
        days: [{ l: ["8.1", "8.2"] }, { l: ["8.3", "8.4"] }, { l: ["8.5", "8.6"] }, { l: ["8.7", "8.8"] }, { l: ["8.9", "8.10"] },
               { l: ["8.11"], note: "full block" }, { l: ["8.12", "8.13"], note: "8.13 is BC only" }, { l: ["8-6-unit-8-review-1", "8-13-unit-8-review-2"], note: "Review" }],
        lessons: [
        { id: "8-1-average-value", num: "8.1", title: "Finding the Average Value of a Function on an Interval" },
        { id: "8-2-position-velocity-acceleration", num: "8.2", title: "Connecting Position, Velocity, and Acceleration of Functions Using Integrals" },
        { id: "8-3-applied-contexts", num: "8.3", title: "Using Accumulation Functions and Definite Integrals in Applied Contexts" },
        { id: "8-4-area-between-curves-x", num: "8.4", title: "Finding the Area Between Curves Expressed as Functions of x" },
        { id: "8-5-area-between-curves-y", num: "8.5", title: "Finding the Area Between Curves Expressed as Functions of y" },
        { id: "8-6-more-than-two-intersections", num: "8.6", title: "Finding the Area Between Curves That Intersect at More Than Two Points" },
        { id: "8-6-unit-8-review-1", num: "8.1–8.6", title: "Unit 8 Review 1: Average Value, Motion, and Area" },
        { id: "8-7-volumes-squares-rectangles", num: "8.7", title: "Volumes with Cross Sections: Squares and Rectangles" },
        { id: "8-8-volumes-triangles-semicircles", num: "8.8", title: "Volumes with Cross Sections: Triangles and Semicircles" },
        { id: "8-9-disc-method-axes", num: "8.9", title: "Volume with Disc Method: Revolving Around the x- or y-Axis" },
        { id: "8-10-disc-method-other-axes", num: "8.10", title: "Volume with Disc Method: Revolving Around Other Axes" },
        { id: "8-11-washer-method-axes", num: "8.11", title: "Volume with Washer Method: Revolving Around the x- or y-Axis" },
        { id: "8-12-washer-method-other-axes", num: "8.12", title: "Volume with Washer Method: Revolving Around Other Axes" },
        { id: "8-13-arc-length", num: "8.13", title: "The Arc Length of a Smooth, Planar Curve and Distance Traveled (BC only)" },
        { id: "8-13-unit-8-review-2", num: "8.7–8.13", title: "Unit 8 Review 2: Volume and Arc Length" },
      ] },
      { n: 9, title: "Parametric Equations, Polar Coordinates, and Vector-Valued Functions (BC only)",
        pacing: "Block pacing: about 5 blocks. Test day separate.",
        days: [{ l: ["9.1", "9.2"] }, { l: ["9.3", "9.4"] }, { l: ["9.5", "9.6"] }, { l: ["9.7", "9.8"] }, { l: ["9.9", "9-9-unit-9-review"], note: "plus review" }],
        lessons: [
        { id: "9-1-parametric-equations", num: "9.1", title: "Defining and Differentiating Parametric Equations" },
        { id: "9-2-second-derivatives", num: "9.2", title: "Second Derivatives of Parametric Equations" },
        { id: "9-3-arc-length", num: "9.3", title: "Finding Arc Lengths of Curves Given by Parametric Equations" },
        { id: "9-4-vector-valued-functions", num: "9.4", title: "Defining and Differentiating Vector-Valued Functions" },
        { id: "9-5-integrating-vector-valued-functions", num: "9.5", title: "Integrating Vector-Valued Functions" },
        { id: "9-6-motion-in-the-plane", num: "9.6", title: "Solving Motion Problems Using Parametric and Vector-Valued Functions" },
        { id: "9-7-polar-derivatives", num: "9.7", title: "Defining Polar Coordinates and Differentiating in Polar Form" },
        { id: "9-8-polar-area", num: "9.8", title: "Find the Area of a Polar Region or the Area Bounded by a Single Polar Curve" },
        { id: "9-9-area-between-polar-curves", num: "9.9", title: "Finding the Area of the Region Bounded by Two Polar Curves" },
        { id: "9-9-unit-9-review", num: "9.1–9.9", title: "Unit 9 Review: Parametric, Vector, and Polar" },
      ] },
      { n: 10, title: "Infinite Sequences and Series (BC only)",
        pacing: "Block pacing: about 8 blocks. Test day separate.",
        days: [{ l: ["10.1", "10.2", "10.3"] }, { l: ["10.4", "10.5"] }, { l: ["10.6", "10.7"] }, { l: ["10.8", "10.9"] }, { l: ["10.10", "10.11"] },
               { l: ["10.12", "10.13"] }, { l: ["10.14", "10.15"] }, { l: ["10-9-unit-10-review-1", "10-15-unit-10-review-2"], note: "Review" }],
        lessons: [
        { id: "10-1-convergent-and-divergent-series", num: "10.1", title: "Defining Convergent and Divergent Infinite Series" },
        { id: "10-2-geometric-series", num: "10.2", title: "Working with Geometric Series" },
        { id: "10-3-nth-term-test", num: "10.3", title: "The nth Term Test for Divergence" },
        { id: "10-4-integral-test", num: "10.4", title: "Integral Test for Convergence" },
        { id: "10-5-harmonic-and-p-series", num: "10.5", title: "Harmonic Series and p-Series" },
        { id: "10-6-comparison-tests", num: "10.6", title: "Comparison Tests for Convergence" },
        { id: "10-7-alternating-series-test", num: "10.7", title: "Alternating Series Test for Convergence" },
        { id: "10-8-ratio-test", num: "10.8", title: "Ratio Test for Convergence" },
        { id: "10-9-absolute-and-conditional-convergence", num: "10.9", title: "Determining Absolute or Conditional Convergence" },
        { id: "10-9-unit-10-review-1", num: "10.1–10.9", title: "Unit 10 Review 1: Convergence Tests" },
        { id: "10-10-alternating-series-error-bound", num: "10.10", title: "Alternating Series Error Bound" },
        { id: "10-11-taylor-polynomials", num: "10.11", title: "Finding Taylor Polynomial Approximations of Functions" },
        { id: "10-12-lagrange-error-bound", num: "10.12", title: "Lagrange Error Bound" },
        { id: "10-13-radius-interval-convergence", num: "10.13", title: "Radius and Interval of Convergence of Power Series" },
        { id: "10-14-taylor-maclaurin-series", num: "10.14", title: "Finding Taylor or Maclaurin Series for a Function" },
        { id: "10-15-functions-as-power-series", num: "10.15", title: "Representing Functions as Power Series" },
        { id: "10-15-unit-10-review-2", num: "10.10–10.15", title: "Unit 10 Review 2: Taylor and Power Series" },
      ] },
    ] },
    { id: "ap-precalc", name: "AP Precalculus", color: "--precalc", units: [
      { n: 1, title: "Polynomial and Rational Functions",
        pacing: "Block pacing: about 12 blocks (5 for 1A, 7 for 1B). Test days separate.",
        days: [{ l: ["1.1", "1.2"] }, { l: ["1.3", "1.4"] }, { l: ["1-5-complex-zeros"], note: "full block" }, { l: ["1-5-writing-polynomials", "1.6"] }, { l: ["1-6-unit-1a-review"] },
               { l: ["1.7", "1.8"] }, { l: ["1-9-vertical-asymptotes", "1.10"] }, { l: ["1-11-division-and-slant"], note: "full block" }, { l: ["1-11-synthetic", "1-11-binomial-theorem"] }, { l: ["1.12"], note: "full block" },
               { l: ["1.13", "1.14"] }, { l: ["1-14-unit-1b-review"] }],
        lessons: [
        { id: "1-1-change-in-tandem", num: "1.1", title: "Change in Tandem" },
        { id: "1-2-average-and-point-rates", num: "1.2", title: "Rates of Change" },
        { id: "1-2-rates-of-change", num: "1.2", title: "Rates of Change (last year)" },
        { id: "1-3-linear-and-quadratic-rates", num: "1.3", title: "Rates of Change in Linear and Quadratic Functions" },
        { id: "1-4-polynomials-and-rates", num: "1.4", title: "Polynomial Functions and Rates of Change" },
        { id: "1-5-complex-zeros", num: "1.5", title: "Polynomial Functions and Complex Zeros, Part 1" },
        { id: "1-5-writing-polynomials", num: "1.5", title: "Polynomial Functions and Complex Zeros, Part 2: Using Zeros to Write Polynomials" },
        { id: "1-5-zeros", num: "1.5", title: "Using Zeros to Write Polynomial Functions (last year)" },
        { id: "1-6-polynomial-end-behavior", num: "1.6", title: "Polynomial Functions and End Behavior" },
        { id: "1-6-unit-1a-review", num: "1.1–1.6", title: "Unit 1A Review: Rates, Zeros, and End Behavior" },
        { id: "1-7-rational-end-behavior", num: "1.7", title: "Rational Functions and End Behavior" },
        { id: "1-7-rational-functions", num: "1.7–1.10", title: "Rational Functions: End Behavior, Zeros, Vertical Asymptotes, and Holes (last year)" },
        { id: "1-8-rational-zeros", num: "1.8", title: "Rational Functions and Zeros" },
        { id: "1-9-vertical-asymptotes", num: "1.9", title: "Rational Functions and Vertical Asymptotes" },
        { id: "1-9-limits-at-asymptotes", num: "1.9", title: "Limits at Vertical Asymptotes (last year)" },
        { id: "1-10-holes", num: "1.10", title: "Rational Functions and Holes" },
        { id: "1-11-division-and-slant", num: "1.11", title: "Equivalent Representations, Part 1: Long Division and Slant Asymptotes" },
        { id: "1-11-synthetic", num: "1.11", title: "Equivalent Representations, Part 2: Synthetic Division" },
        { id: "1-11-binomial-theorem", num: "1.11", title: "Equivalent Representations, Part 3: Forms and the Binomial Theorem" },
        { id: "1-11-long-division", num: "1.11", title: "Polynomial Long Division (last year)" },
        { id: "1-11-synthetic-division", num: "1.11", title: "Synthetic Division (last year)" },
        { id: "1-11-slant-asymptotes", num: "1.11", title: "Slant Asymptotes (last year)" },
        { id: "1-11-review", num: "1.1–1.11", title: "Unit 1 Review: Forms, Features, and the Binomial Theorem (last year)" },
        { id: "1-12-transformations", num: "1.12", title: "Transformations of Functions" },
        { id: "1-13-model-selection", num: "1.13", title: "Function Model Selection and Assumptions" },
        { id: "1-14-model-construction", num: "1.14", title: "Function Model Construction and Application" },
        { id: "1-14-unit-1b-review", num: "1.7–1.14", title: "Unit 1B Review: Rational Functions, Transformations, and Models" },
      ] },
      { n: 2, title: "Exponential and Logarithmic Functions",
        pacing: "Block pacing: about 13 blocks (6 for 2A, 7 for 2B). Test days separate.",
        days: [{ l: ["2.1", "2.2"] }, { l: ["2.3", "2.4"] }, { l: ["2.5"], note: "full block" }, { l: ["2.6"], note: "full block" }, { l: ["2.7", "2.8"] }, { l: ["2-8-unit-2a-review"] },
               { l: ["2.9", "2.10"] }, { l: ["2.11"], note: "full block" }, { l: ["2.12"], note: "full block" }, { l: ["2-13-exponential-equations"], note: "full block" }, { l: ["2-13-logarithmic-equations"], note: "full block" },
               { l: ["2.14", "2.15"] }, { l: ["2-15-unit-2b-review"] }],
        lessons: [
        { id: "2-1-sequences", num: "2.1", title: "Arithmetic and Geometric Sequences" },
        { id: "2-2-linear-and-exponential", num: "2.2", title: "Linear and Exponential Functions" },
        { id: "2-3-exponential-functions", num: "2.3", title: "Exponential Functions" },
        { id: "2-4-rewriting-exponentials", num: "2.4", title: "Rewriting Exponentials" },
        { id: "2-5-exponential-modeling", num: "2.5", title: "Exponential Context and Data Modeling" },
        { id: "2-6-choosing-a-model", num: "2.6", title: "Choosing and Checking a Model" },
        { id: "2-7-composition", num: "2.7", title: "Composition of Functions" },
        { id: "2-8-inverse-functions", num: "2.8", title: "Inverse Functions" },
        { id: "2-8-unit-2a-review", num: "2.1–2.8", title: "Unit 2A Review: Sequences, Exponentials, Composition, and Inverses" },
        { id: "2-9-logarithmic-expressions", num: "2.9", title: "Logarithmic Expressions" },
        { id: "2-10-inverses-of-exponentials", num: "2.10", title: "Inverses of Exponential Functions" },
        { id: "2-11-logarithmic-functions", num: "2.11", title: "Logarithmic Functions" },
        { id: "2-12-properties-of-logs", num: "2.12", title: "Properties of Logs" },
        { id: "2-13-exponential-equations", num: "2.13", title: "Equations and Inequalities, Part 1: Exponential" },
        { id: "2-13-logarithmic-equations", num: "2.13", title: "Equations and Inequalities, Part 2: Logarithmic, and Finding Inverses" },
        { id: "2-14-logarithmic-modeling", num: "2.14", title: "Logarithmic Context and Data Modeling" },
        { id: "2-15-semi-log-plots", num: "2.15", title: "Semi-log Plots" },
        { id: "2-15-unit-2b-review", num: "2.9–2.15", title: "Unit 2B Review: Logs, Equations, and Semi-log Plots" },
      ] },
      { n: 3, title: "Trigonometric and Polar Functions",
        pacing: "Block pacing: about 17 blocks (8 for 3A, 9 for 3B). Test days separate.",
        days: [{ l: ["3.0"] }, { l: ["3.1"] }, { l: ["3.2", "3.3"] }, { l: ["3.4"] }, { l: ["3.5"] }, { l: ["3.6"] }, { l: ["3.7"] }, { l: ["3-7-unit-3a-review"] },
               { l: ["3.8"] }, { l: ["3.9"] }, { l: ["3.10"] }, { l: ["3.11", "3-12-pythagorean-identity"] }, { l: ["3-12-sum-double-angle"] }, { l: ["3.13"] }, { l: ["3.14"] }, { l: ["3.15"] }, { l: ["3-15-unit-3b-review"] }],
        lessons: [
        { id: "3-0-unit-circle", num: "3.0", title: "The Unit Circle and How to Use It to Evaluate Trig Ratios" },
        { id: "3-1-periodic-phenomena", num: "3.1", title: "Periodic Phenomena" },
        { id: "3-2-sine-cosine-tangent", num: "3.2", title: "Sine, Cosine, and Tangent" },
        { id: "3-3-function-values", num: "3.3", title: "Sine and Cosine Function Values" },
        { id: "3-4-sine-cosine-graphs", num: "3.4", title: "Sine and Cosine Function Graphs" },
        { id: "3-5-sinusoidal-functions", num: "3.5", title: "Sinusoidal Functions" },
        { id: "3-6-transformations", num: "3.6", title: "Sinusoidal Function Transformations" },
        { id: "3-7-data-modeling", num: "3.7", title: "Sinusoidal Function Context and Data Modeling" },
        { id: "3-7-unit-3a-review", num: "3.0–3.7", title: "Unit 3A Review: Trig Values, Sinusoidal Graphs, and Modeling" },
        { id: "3-8-tangent-function", num: "3.8", title: "The Tangent Function" },
        { id: "3-9-inverse-trig", num: "3.9", title: "Inverse Trigonometric Functions" },
        { id: "3-10-trig-equations", num: "3.10", title: "Trigonometric Equations and Inequalities" },
        { id: "3-11-secant-cosecant-cotangent", num: "3.11", title: "The Secant, Cosecant, and Cotangent Functions" },
        { id: "3-12-pythagorean-identity", num: "3.12", title: "Equivalent Representations, Part 1: The Pythagorean Identity" },
        { id: "3-12-sum-double-angle", num: "3.12", title: "Equivalent Representations, Part 2: Sum and Double-Angle Identities" },
        { id: "3-13-polar-coordinates", num: "3.13", title: "Trigonometry and Polar Coordinates" },
        { id: "3-14-polar-graphs", num: "3.14", title: "Polar Function Graphs" },
        { id: "3-15-polar-rates-of-change", num: "3.15", title: "Rates of Change in Polar Functions" },
        { id: "3-15-unit-3b-review", num: "3.8–3.15", title: "Unit 3B Review: Tangent, Inverses, Identities, and Polar" },
      ] },
    ] },
    { id: "algebra-2", name: "Algebra 2", color: "--algebra", units: [
      { n: 3, title: "Polynomial Functions", lessons: [
        { id: "3-6-polynomial-roundup", num: "3.6", title: "Multiplying Polynomials & Graphing Polynomials from Zeros" },
        { id: "3-7-graphing-polynomials", num: "3.7", title: "Graphing Polynomial Functions" },
      ] },
      { n: 4, title: "Rational Functions", lessons: [
        { id: "4-1-defining-rational-functions", num: "4.1", title: "Defining Rational Functions & Basic Exponent Rules" },
        { id: "4-2-multiplying-dividing", num: "4.2", title: "Multiplying & Dividing Factored Expressions" },
        { id: "4-3-simplify-by-factoring", num: "4.3", title: "Factoring Review & Simplifying by Factoring" },
        { id: "4-4-multiply-divide-rational", num: "4.4", title: "Multiplying & Dividing Rational Expressions" },
        { id: "4-5-vas-and-holes", num: "4.5", title: "Vertical Asymptotes & Holes" },
        { id: "4-6-mixed-asymptotes", num: "4.6", title: "Mixed Holes & Asymptotes" },
        { id: "4-7-graphing-rational", num: "4.7", title: "Graphing Rational Functions" },
      ] },
    ] },
  ],
  // REVIEW TOOLS: the center hex on the home page and the Review Tools page.
  // The page shows the sections in this order, each with its tools under it.
  // To add a tool: put its page in review/<id>/index.html and add one line
  // to "tools" with the section it belongs in, like
  //   { section: "Algebra", id: "parent-functions", title: "Parent Function Practice", about: "..." },
  review: { name: "Review Tools", href: "review/index.html",
    sections: [
      { name: "Algebra", color: "--algebra" },
      { name: "Precalculus", color: "--precalc" },
      { name: "Calculus", color: "--calc" },
      { name: "Statistics", color: "--physics" },
    ],
    tools: [
      { section: "Algebra", id: "parent-functions", title: "Parent Function Practice", about: "Match each parent function's name, equation, and graph." },
      { section: "Algebra", id: "transformations", title: "Transformation Practice", about: "Read an equation and describe its shifts, reflections, stretches, and compressions." },
      { section: "Algebra", id: "exponents", title: "Exponent Properties Practice", about: "Simplify with the exponent rules, and switch between radicals and fractional exponents." },
      { section: "Precalculus", id: "unit-circle", title: "Unit Circle Practice", about: "Exact values of sine, cosine, tangent, and the reciprocal functions, in radians or degrees." },
      { section: "Precalculus", id: "limits-graphs", title: "Limits from Graphs", about: "One-sided and two-sided limits from graphs and tables, including holes, jumps, and asymptotes." },
      { section: "Precalculus", id: "polynomial-functions", title: "Polynomial Functions Practice", about: "Zeros and multiplicity, end behavior, degree, intercepts, and turning points. Write polynomials from their zeros and match them to graphs." },
      { section: "Precalculus", id: "synthetic-division", title: "Synthetic Division Practice", about: "Divide by (x − c) one slot at a time, predict the remainder with the Remainder Theorem, and use the result to factor." },
      { section: "Precalculus", id: "long-division", title: "Polynomial Long Division Practice", about: "Divide by x − c, ax + b, or a quadratic one box at a time: divide, multiply, subtract, bring down. Then write the answer and factor." },
      { section: "Precalculus", id: "rational-functions", title: "Rational Functions Practice", about: "Holes, vertical and horizontal asymptotes, and intercepts, with limit notation at the asymptotes and the ends. Match equations to graphs." },
      { section: "Calculus", id: "limits-equations", title: "Limits from Equations", about: "Plug in, factor, conjugates, piecewise, limits at infinity, trig limits, and L'Hôpital's Rule, with worked steps." },
      { section: "Calculus", id: "derivatives", title: "Derivative Rules Practice", about: "Product, quotient, chain, inverse trig, and implicit differentiation, with hints and worked steps." },
      { section: "Calculus", id: "indefinite-integrals", title: "Indefinite Integrals", about: "Antiderivative rules, inverse trig, and u-substitution (linear and non-linear), with + C required." },
      { section: "Calculus", id: "definite-integrals", title: "Definite Integrals", about: "The Fundamental Theorem, changing bounds in u-substitution, initial value problems, properties, and signed area from a graph." },
      { section: "Calculus", id: "f-fprime-graphs", title: "Reading f, f′, and f″ from Graphs", about: "What the graph of f′ says about f: increasing, extrema, concavity, inflection points, with sign charts and AP-style reasons." },
      { section: "Calculus", id: "series-tests", title: "Series Tests Practice", about: "Converge or diverge? Choose from the nth term, geometric, p-series, integral, comparison, alternating, and ratio tests, with absolute vs. conditional convergence." },
      { section: "Calculus", id: "particle-motion", title: "Particle Motion Practice", about: "Straight-line motion from a position formula, velocity formula, graph, or table: direction, speeding up or slowing down, rates, and (after Unit 8) distance and position." },
      { section: "Statistics", id: "density-curves", title: "Density Curve Explorer", about: "Shape a normal or skewed curve, shade a region, and see probability as area." },
    ] },
};

// ---------------------------------------------------------
// Below this line is the machinery. You shouldn't need to edit it.
// ---------------------------------------------------------

// The site's top folder, worked out from where this file lives, so
// links work on GitHub and when opening files straight from your computer.
const ROOT = new URL(".", document.currentScript.src).href;

const lessonCount = (c) => c.units.reduce((sum, u) => sum + u.lessons.length, 0);
const courseHref = (c) => ROOT + c.id + "/index.html";
const lessonHref = (c, u, l) => ROOT + c.id + "/unit-" + u.n + "/" + l.id + "/index.html";
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

const page = document.body.dataset;            // what kind of page this is
const here = SITE.courses.find((c) => c.id === page.course);

// ----- Header -----
function buildHeader() {
  const slot = document.getElementById("site-header");
  if (!slot) return;

  const courseLinks = SITE.courses.map((c) => {
    const current = here && c.id === here.id ? ' aria-current="page"' : "";
    const soon = lessonCount(c) ? "" : '<span class="soon">Coming soon</span>';
    return `<a href="${courseHref(c)}"${current}><span class="dot" style="--c: var(${c.color})"></span>${esc(c.name)}${soon}</a>`;
  }).join("");


  slot.outerHTML = `
  <header class="site-header${page.page === "lesson" ? " slim" : ""}">
    <div class="container">
      <a class="brand" href="${ROOT}index.html"><strong>Mr. Binschus</strong><span>Math &amp; Physics</span></a>
      <nav class="site-nav" aria-label="Main">
        <details class="menu"><summary>Courses</summary><div class="menu-panel">${courseLinks}</div></details>
        <button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
      </nav>
    </div>
  </header>`;
}

// ----- Home page: honeycomb of hexagon tiles -----
// Three rows (2, 3, 2), like the AstroClass dashboard. Each row lists what
// goes in it, left to right: a course id, "review" (the center), or "soon".
const HONEYCOMB = [
  ["ap-precalc", "ap-calc"],
  ["algebra-2", "review", "ap-physics-1"],
  ["soon", "soon"],
];

function buildHexes() {
  const slot = document.getElementById("course-tiles");
  if (!slot) return;
  const inner = (title, tag) => `<div class="hex-ring"><div class="hex-shape"><h3>${title}</h3>${tag ? `<span class="tag">${tag}</span>` : ""}</div></div>`;

  const tile = (key) => {
    if (key === "soon") return `<div class="hex is-soon" aria-hidden="true">${inner("Coming soon", "")}</div>`;
    if (key === "review") {
      const r = SITE.review;
      return r.href
        ? `<a class="hex is-center" href="${ROOT + r.href}">${inner(esc(r.name), "Open tools")}</a>`
        : `<div class="hex is-center">${inner(esc(r.name), "Coming soon")}</div>`;
    }
    const c = SITE.courses.find((x) => x.id === key);
    if (!c) return "";
    const open = lessonCount(c) > 0;
    const name = esc(c.name).replace(/ (\S+ \/ )/, "<br>$1");   // "AP Calculus<br>AB / BC"
    return `<a class="hex${open ? "" : " is-soon"}" href="${courseHref(c)}"${open ? ` style="--c: var(${c.color})"` : ""}>${inner(name, open ? "Open notes" : "Coming soon")}</a>`;
  };

  slot.innerHTML = HONEYCOMB.map((row) => `<div class="hex-row">${row.map(tile).join("")}</div>`).join("");
}

// ----- Course page: title + unit timeline -----
function buildCoursePage() {
  const slot = document.getElementById("course-timeline");
  if (!slot || !here) return;
  document.querySelectorAll("[data-course-name]").forEach((el) => (el.textContent = here.name));
  document.title = here.name + " | Mr. Binschus Math & Physics";
  document.body.style.setProperty("--c", `var(${here.color})`);

  if (!lessonCount(here)) {
    document.querySelectorAll("[data-course-lede]").forEach((el) => el.remove());
    slot.innerHTML = `<div class="soon-panel"><p class="eyebrow">Coming soon</p>
      <p>Notes for ${esc(here.name)} aren't posted yet. Check back soon, or pick another course from the <strong>Courses</strong> menu above.</p>
      <a class="btn btn-outline" href="${ROOT}index.html">Back to all courses</a></div>`;
    return;
  }
  slot.innerHTML = `<ol class="timeline">` + here.units.map((u) => {
    const has = u.lessons.length > 0;
    const link = (l) =>
      `<li><a class="lesson-link" href="${lessonHref(here, u, l)}"><span class="num">${esc(l.num)}</span>${esc(l.title)}<span class="go" aria-hidden="true">&rarr;</span></a></li>`;
    let body = `<p class="empty">Notes coming soon</p>`;
    if (has && u.days) {
      // Block-pacing groups: lessons taught on the same day sit together under a small "Day" tag
      const used = new Set();
      body = u.days.map((d, i) => {
        const ls = (d.l || []).map((n) => u.lessons.find((l) => l.num === n || l.id === n)).filter(Boolean);
        ls.forEach((l) => used.add(l));
        if (!ls.length && !d.note) return "";
        const note = d.note ? `<span class="day-note">${esc(d.note)}</span>` : "";
        const list = ls.length ? `<ul class="lesson-list">${ls.map(link).join("")}</ul>` : "";
        return `<div class="day"><p class="day-tag">Day ${i + 1}${note}</p>${list}</div>`;
      }).join("");
      const rest = u.lessons.filter((l) => !used.has(l));
      if (rest.length) body += `<ul class="lesson-list">${rest.map(link).join("")}</ul>`;
    } else if (has) {
      body = `<ul class="lesson-list">${u.lessons.map(link).join("")}</ul>`;
    }
    const pacing = has && u.pacing ? `<p class="unit-pacing">${esc(u.pacing)}</p>` : "";
    const node = `<span class="unit-node" aria-hidden="true">${u.n}</span>`;
    if (!has) return `<li class="unit">${node}<h2 class="unit-title"><span class="sr-only">Unit ${u.n}: </span>${esc(u.title)}</h2>${body}</li>`;
    // Units with lessons fold open and closed (closed by default unless it's the course's only unit with lessons)
    // Header: "16 Lessons · 9 Days". Unit reviews and "(last year)" decks aren't counted as lessons.
    const n = u.lessons.filter((l) => !/\(last year\)$|^Unit \S+ Review\b/.test(l.title)).length;
    const days = u.dayCount || (u.days ? u.days.length + (u.days.length === 1 ? " Day" : " Days") : "");
    const count = n + (n === 1 ? " Lesson" : " Lessons") + (days ? " · " + days : "");
    const open = here.units.filter((x) => x.lessons.length).length === 1 ? " open" : "";
    return `<li class="unit has-lessons">${node}<details class="unit-fold"${open}>
      <summary><span class="unit-head"><h2 class="unit-title"><span class="sr-only">Unit ${u.n}: </span>${esc(u.title)}</h2><span class="unit-count">${count}</span></span><span class="fold-icon" aria-hidden="true"></span></summary>
      ${pacing}${body}</details></li>`;
  }).join("") + `</ol>`;
}

// ----- Lesson page: breadcrumb, title, course color -----
function buildLessonPage() {
  if (page.page !== "lesson" || !here) return;
  document.body.style.setProperty("--c", `var(${here.color})`);
  for (const u of here.units) {
    const l = u.lessons.find((x) => x.id === page.lesson);
    if (!l) continue;
    const crumb = document.getElementById("breadcrumb");
    if (crumb) crumb.innerHTML = `<a href="${courseHref(here)}">${esc(here.name)}</a> <span aria-hidden="true">/</span> Unit ${u.n}: ${esc(u.title)}`;
    document.title = `Topic ${l.num} – ${l.title} | ${here.name}`;
    document.querySelectorAll("[data-lesson-title]").forEach((el) => (el.textContent = `Topic ${l.num} – ${l.title}`));
  }
  // Phones: slides are too small to read upright, so show a tip (CSS shows it only on small screens)
  const frame = document.querySelector(".show-frame");
  if (frame && !document.querySelector(".phone-tip")) {
    const tip = document.createElement("p");
    tip.className = "phone-tip";
    tip.textContent = "On a phone? Turn it sideways and tap Full screen so the slides are big enough to read.";
    frame.before(tip);
  }
}

// ----- Review Tools page: a heading for each section, its tools under it -----
function buildReviewPage() {
  const slot = document.getElementById("review-list");
  if (!slot) return;
  const link = (t) =>
    `<li><a class="lesson-link tool-link" href="${ROOT}review/${t.id}/index.html">
      <span class="tool-text"><strong>${esc(t.title)}</strong><span class="tool-about">${esc(t.about || "")}</span></span>
      <span class="go" aria-hidden="true">&rarr;</span></a></li>`;
  const { sections, tools } = SITE.review;
  // a tool whose section isn't listed still shows, in an "Other" section at the end
  const names = sections.map((s) => s.name);
  const extra = tools.filter((t) => !names.includes(t.section));
  const all = extra.length ? sections.concat([{ name: "Other", color: "--soon" }]) : sections;
  slot.innerHTML = all.map((sec) => {
    const mine = sec.name === "Other" ? extra : tools.filter((t) => t.section === sec.name);
    if (!mine.length) return "";
    return `<section class="tool-section" style="--c: var(${sec.color})">
      <h2 class="tool-section-title">${esc(sec.name)}</h2>
      <ul class="tool-list">${mine.map(link).join("")}</ul></section>`;
  }).join("");
}

// ----- Footer (every page) -----
function buildFooter() {
  if (document.querySelector(".site-footer")) return;
  const f = document.createElement("footer");
  f.className = "site-footer";
  f.innerHTML = `<div class="container">&copy; 2026 Roger Binschus &middot; Mr. Binschus Math &amp; Physics</div>`;
  document.body.appendChild(f);
}

buildHeader();
buildFooter();
buildHexes();
buildCoursePage();
buildLessonPage();
buildReviewPage();

// ----- Light/dark switch (remembers the choice on this device) -----
(function () {
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.dataset.theme || (prefersDark.matches ? "dark" : "light");
  function updateToggle() {
    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    const dark = currentTheme() === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", String(dark));
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme-toggle")) return;
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (err) { /* storage blocked: still switches for this visit */ }
    updateToggle();
  });
  prefersDark.addEventListener("change", updateToggle);
  updateToggle();
})();

// ----- Menus: close on outside click or Escape; one open at a time -----
document.addEventListener("click", (e) => {
  document.querySelectorAll("details.menu[open]").forEach((m) => { if (!m.contains(e.target)) m.removeAttribute("open"); });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll("details.menu[open]").forEach((m) => { m.removeAttribute("open"); m.querySelector("summary").focus(); });
});
document.querySelectorAll("details.menu").forEach((menu) => {
  menu.addEventListener("toggle", () => {
    if (!menu.open) return;
    document.querySelectorAll("details.menu[open]").forEach((o) => { if (o !== menu) o.removeAttribute("open"); });
  });
});
