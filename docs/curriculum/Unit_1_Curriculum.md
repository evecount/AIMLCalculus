# ---

**Unit 1: Limits & Continuity (The Calculus of Approximation)**

**Mission:** Master the mathematics of "approaching" values to build the intuition for Optimization (Gradient Descent) and Data Integrity.

## ---

**1.1 Defining Limits and Using Limit Notation**

**The Academic Standard (AP Calc BC):**

* **Definition:** A limit describes the value $f(x)$ approaches as $x$ gets arbitrarily close to $c$.  
* **Notation:** $\\lim\_{x \\to c} f(x) \= L$.  
* **Key Concept:** The limit exists if and only if the left-hand limit equals the right-hand limit: $\\lim\_{x \\to c^-} f(x) \= \\lim\_{x \\to c^+} f(x) \= L$.

**The Engineer's Translation (Python/SQL):**

* **Concept:** "Approaching" is just a for loop with increasing precision.  
* **Python:**  
  Python  
  \# approaching c from the left  
  c \= 5  
  for i in \[0.1, 0.01, 0.001\]:  
      print(f(c \- i))

* **ML Context:** This is the foundational logic of the **Derivative**. In Backpropagation, we cannot calculate the slope at a single point without conceptually "approaching" it from two sides to find the tangent.

## ---

**1.2 Estimating Limit Values from Graphs**

**The Academic Standard:**

* **Skill:** Visual inspection. If the graph lines from the left and right meet at a specific y-value (even if there is an open circle/hole there), that y-value is the limit.  
* **Pitfall:** If there is a "jump" (gap) in the line, the limit **does not exist (DNE)**.

**The Engineer's Translation:**

* **Concept:** Visualizing Loss Functions.  
* **Python:** Using matplotlib.pyplot to plot points around a singularity.  
* **ML Context:** This is **Visualizing Convergence**. When training a model, you plot the Loss vs. Epochs. If the line jumps erratically, your model isn't converging (limit DNE). If it smooths out to a flat line, it has reached a limit (convergence).

## ---

**1.3 Estimating Limit Values from Tables**

**The Academic Standard:**

* **Skill:** Given a table of $x$ values ($1.9, 1.99, 1.999$) and $f(x)$, identify the trend.

**The Engineer's Translation:**

* **Concept:** Numerical Analysis.  
* **SQL:**  
  SQL  
  \-- Finding the trend of user activity as they approach a specific event time  
  SELECT timestamp, activity\_score   
  FROM user\_logs   
  WHERE timestamp BETWEEN '11:59:00' AND '12:00:00'  
  ORDER BY timestamp ASC;

* **ML Context:** **Hyperparameter Tuning.** You test Learning Rates of 0.1, 0.01, 0.001 (a table) and watch the validation accuracy to see where it "limits" out.

## ---

**1.4 Determining Limits Using Algebraic Properties (Limit Laws)**

**The Academic Standard:**

* **Rules:**  
  * Sum: $\\lim(f \+ g) \= \\lim f \+ \\lim g$  
  * Product: $\\lim(f \\cdot g) \= \\lim f \\cdot \\lim g$  
  * Constant: $\\lim(k \\cdot f) \= k \\cdot \\lim f$

**The Engineer's Translation:**

* **Concept:** Code Modularity. You can break a complex function into small functions, solve them separately, and combine the results.  
* **Python:**  
  Python  
  \# If calculating loss\_total is hard, calculate loss\_data and loss\_regularization separately  
  total\_limit \= limit(loss\_data) \+ limit(loss\_reg)

* **ML Context:** **Computational Graphs** (TensorFlow/PyTorch). These libraries break complex equations into small nodes. Limit laws guarantee that computing gradients node-by-node and adding them up gives the correct total gradient.

## ---

**1.5 Determining Limits Using Direct Substitution**

**The Academic Standard:**

* **Method:** If $f(x)$ is continuous at $c$, just plug in $c$.  
* **Example:** $\\lim\_{x \\to 2} (3x \+ 1\) \= 3(2) \+ 1 \= 7$.

**The Engineer's Translation:**

* **Concept:** The "Happy Path." No errors, no edge cases.  
* **Code:** Normal function execution. result \= func(input).  
* **ML Context:** **Inference.** Once a model is trained, running a prediction is just "Direct Substitution." You plug in the input, you get the output.

## ---

**1.6 Determining Limits Using Algebraic Manipulation**

**The Academic Standard:**

* **Problem:** Getting $\\frac{0}{0}$ (Indeterminate Form).  
* **Solution:** Factor, cancel, or rationalize to remove the "problem term" (the hole).  
* **Example:** $\\frac{x^2 \- 4}{x \- 2} \\to \\frac{(x-2)(x+2)}{(x-2)} \\to x+2$. Now plug in 2 $\\to$ 4\.

**The Engineer's Translation:**

* **Concept:** Refactoring / Bug Fixing.  
* **Code:** Removing a ZeroDivisionError by simplifying your logic before running the code.  
* **ML Context:** **Feature Engineering.** If a feature (column) has 0 variance (dividing by zero in normalization), you remove or transform that column so the model doesn't crash.

## ---

**1.7 Selecting Procedures for Determining Limits**

**The Academic Standard:**

* **Strategy:** Flowchart logic.  
  1. Try Direct Substitution.  
  2. If $\\frac{0}{0}$, try Factoring/Conjugates.  
  3. If still stuck, try approximation or L'Hopital's rule (later).

**The Engineer's Translation:**

* **Concept:** Algorithmic Thinking / try-catch blocks.  
* **Python:**  
  Python  
  try:  
      return direct\_substitution(x)  
  except ZeroDivisionError:  
      return algebraic\_simplification(x)

* **ML Context:** **Model Selection.** Try a simple Linear Regression first (Direct Sub). If it fails (underfits), try a Neural Network (Complex Manipulation).

## ---

**1.8 Determining Limits Using the Squeeze Theorem**

**The Academic Standard:**

* **Theorem:** If $g(x) \\le f(x) \\le h(x)$ and $\\lim g(x) \= \\lim h(x) \= L$, then $\\lim f(x) \= L$.  
* **Analogy:** If two friends (g and h) walk into a room holding your hands, you (f) must also enter the room.

**The Engineer's Translation:**

* **Concept:** Bounding Box / Upper and Lower Bounds.  
* **Code:** Assertions.  
  Python  
  assert lower\_bound \<= result \<= upper\_bound

* **ML Context:** **Loss Clipping** or **Gradient Clipping**. We force the values to stay within a specific range to prevent the model from exploding. We "squeeze" the gradients.

## ---

**1.9 Exploring Types of Discontinuities**

**The Academic Standard:**

* **Types:**  
  1. **Removable (Hole):** Limit exists, but $f(c)$ is undefined or wrong.  
  2. **Jump:** Left limit $\\ne$ Right limit.  
  3. **Infinite (Asymptote):** Function goes to $\\infty$.

**The Engineer's Translation:**

* **Concept:** Data Anomalies.  
  1. **Hole:** Missing data point (NaN).  
  2. **Jump:** Sudden regime shift (e.g., stock market crash, sensor calibration change).  
  3. **Infinite:** Exploding Gradients (NaNs in training).  
* **ML Context:** Identifying these is the first step in **Data Cleaning**. You cannot train on discontinuous data without fixing it first.

## ---

**1.10 Defining Continuity at a Point**

**The Academic Standard:**

* **The 3 Rules:**  
  1. $f(c)$ is defined.  
  2. $\\lim\_{x \\to c} f(x)$ exists.  
  3. The Limit \= The Function Value.

**The Engineer's Translation:**

* **Concept:** Data Integrity / Smoothness.  
* **Code:** A function is "continuous" if it produces predictable outputs without throwing exceptions.  
* **ML Context:** **Activation Functions.** We prefer functions like ReLU or Sigmoid because they are continuous. A broken (discontinuous) activation function breaks the chain rule in Backpropagation.

## ---

**1.11 Confirming Continuity Over an Interval**

**The Academic Standard:**

* **Definition:** The function is continuous at every single point between $\[a, b\]$. No breaks, no holes.

**The Engineer's Translation:**

* **Concept:** Uptime / System Stability.  
* **SQL:**  
  SQL  
  \-- Checking for gaps in time-series data  
  SELECT \* FROM server\_logs  
  WHERE status \!= '200 OK'; \-- finding the discontinuities

* **ML Context:** **Time Series Analysis.** To predict stock prices or weather, we assume the underlying process is continuous over the time interval.

## ---

**1.12 Removing Discontinuities**

**The Academic Standard:**

* **Method:** Redefining the function at the "hole" to plug it up.  
* **Math:** If $f(x)$ has a hole at $x=2$ with height 4, we define a new function $g(x)$ where $g(2)=4$.

**The Engineer's Translation:**

* **Concept:** Imputation.  
* **Python (Pandas):**  
  Python  
  df\['column'\].fillna(df\['column'\].mean(), inplace=True)

* **ML Context:** **Handling Missing Data.** We "remove the discontinuity" by filling the empty cells with the average value, allowing the ML algorithm to run smoothly.

## ---

**1.13 Connecting Infinite Limits and Vertical Asymptotes**

**The Academic Standard:**

* **Definition:** If $\\lim\_{x \\to c} f(x) \= \\infty$, there is a **Vertical Asymptote** at $x=c$.  
* **Visual:** The graph shoots straight up or down.

**The Engineer's Translation:**

* **Concept:** Buffer Overflow / System Crash.  
* **Code:** When a variable exceeds MAX\_INT or float('inf').  
* **ML Context:** **The Exploding Gradient Problem.** If the weights in your Neural Network grow too large during training, they hit a "Vertical Asymptote" and the model crashes (outputs NaN).

## ---

**1.14 Connecting Limits at Infinity and Horizontal Asymptotes**

**The Academic Standard:**

* **Definition:** If $\\lim\_{x \\to \\infty} f(x) \= L$, there is a **Horizontal Asymptote** at $y=L$.  
* **Meaning:** In the long run, the function settles down to value $L$.

**The Engineer's Translation:**

* **Concept:** Steady State / Convergence.  
* **Code:** The value a recursive function settles on after $N$ iterations.  
* **ML Context:** **Model Convergence.** We want the Loss Function to have a horizontal asymptote at $0$. As time $\\to \\infty$ (more training epochs), the error should approach a flat line (minimum error).

## ---

**1.15 Working with the Intermediate Value Theorem (IVT)**

**The Academic Standard:**

* **Theorem:** If $f$ is continuous on $\[a, b\]$ and $k$ is between $f(a)$ and $f(b)$, there **must** be some $c$ where $f(c) \= k$.  
* **Plain English:** To go from \-5 to \+5 without jumping, you *must* cross 0\.

**The Engineer's Translation:**

* **Concept:** Binary Search / Existence Proofs.  
* **Algorithm:** If func(low) \< 0 and func(high) \> 0, we know a root (zero) exists between them. We can use Binary Search to find it.  
* **ML Context:** **Decision Boundaries.** In classification (Cat vs. Dog), if one side of the data space is "Cat" (1) and the other is "Dog" (-1), there must be a "Decision Boundary" (0) somewhere in between where the model is unsure. IVT guarantees this boundary exists.