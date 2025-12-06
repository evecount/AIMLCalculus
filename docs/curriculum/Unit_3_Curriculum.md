Here is the **Master Curriculum File for Unit 3**.

This is the most critical unit for Deep Learning. If Unit 2 was the "engine," Unit 3 is the **"Transmission."** It explains how to pass signals through deep, complex systems (The Chain Rule) and how to handle relationships that aren't simple straight lines (Implicit Differentiation).

Save this as Unit\_3\_Curriculum.md.

# ---

**Unit 3: Differentiation: Composite, Implicit, & Inverse (The Calculus of Deep Learning)**

**Mission:** Master the **Chain Rule**—the single most important algorithm in Machine Learning history. Without Unit 3, "Deep Learning" is mathematically impossible.

## ---

**3.1 & 3.2 The Chain Rule (Introduction & Practice)**

**The Academic Standard (AP Calc BC):**

* **The Rule:** How to differentiate a "function inside a function" ($f(g(x))$).  
* **Formula:** $\\frac{d}{dx}\[f(g(x))\] \= f'(g(x)) \\cdot g'(x)$.  
* **Mnemonic:** "Derivative of the outside $\\times$ Derivative of the inside."  
* **Leibniz Notation:** $\\frac{dy}{dx} \= \\frac{dy}{du} \\cdot \\frac{du}{dx}$. (This looks like multiplying fractions\!).

**The Engineer's Translation:**

* **Concept:** Backpropagation (The "Blame Game").  
* **ML Context:** This **IS** Neural Network training.  
  * A Neural Network is just a massive composite function: $y \= \\text{Layer}\_3(\\text{Layer}\_2(\\text{Layer}\_1(x)))$.  
  * To fix the error at the end, we need to know how much to change the weights in Layer 1\.  
  * The Chain Rule tells us to multiply the "sensitivity" of Layer 3 $\\times$ Layer 2 $\\times$ Layer 1 to find that value.  
* **Python (PyTorch style):**  
  Python  
  \# y \= f(g(x))  
  \# dy/dx \= dy/dg \* dg/dx  
  gradient\_total \= gradient\_layer\_2 \* gradient\_layer\_1

## ---

**3.3 Implicit Differentiation**

**The Academic Standard:**

* **The Problem:** Sometimes you can't isolate $y$ by itself. (e.g., $x^2 \+ y^2 \= 25$).  
* **The Method:** Differentiate both sides with respect to $x$. Whenever you touch a $y$, multiply by $\\frac{dy}{dx}$ (Chain Rule), then solve for $\\frac{dy}{dx}$ algebraically.

**The Engineer's Translation:**

* **Concept:** Traveling along a Contour / Level Set.  
* **ML Context:** **Decision Boundaries.**  
  * In classification, the boundary between "Cat" and "Dog" might be a complex circle or oval ($x^2 \+ y^2 \= r^2$).  
  * We can't write this as a simple function $y \= f(x)$.  
  * Implicit differentiation allows us to calculate the **normal vector** (perpendicular direction) to this boundary, which tells us exactly how to "push" a data point across the boundary to change its classification (used in Adversarial Attacks).

## ---

**3.4 Differentiating Inverse Functions**

**The Academic Standard:**

* **The Rule:** If $(a, b)$ is on the graph of $f$, then $(b, a)$ is on the graph of $f^{-1}$.  
* **Formula:** $(f^{-1})'(b) \= \\frac{1}{f'(a)}$.  
* **Visual:** The slopes are reciprocals. If $f$ is steep ($m=5$), the inverse $f^{-1}$ is shallow ($m=1/5$).

**The Engineer's Translation:**

* **Concept:** Encoding vs. Decoding.  
* **ML Context:** **Generative AI (VAEs / GANs).**  
  * **$f(x)$ (Encoder):** Takes an image (pixels) and maps it to a latent code (numbers).  
  * **$f^{-1}(x)$ (Decoder):** Takes the code and maps it back to an image.  
  * This derivative rule tells us: If a small change in the image causes a *huge* change in the code (steep slope), then a huge change in the code will cause only a *small* change in the generated image (shallow slope).

## ---

**3.5 Differentiating Inverse Trigonometric Functions**

**The Academic Standard:**

* **Formulas to Memorize:**  
  * $\\frac{d}{dx}(\\sin^{-1} x) \= \\frac{1}{\\sqrt{1-x^2}}$  
  * $\\frac{d}{dx}(\\tan^{-1} x) \= \\frac{1}{1+x^2}$  
  * $\\frac{d}{dx}(\\sec^{-1} x) \= \\frac{1}{|x|\\sqrt{x^2-1}}$

**The Engineer's Translation:**

* **Concept:** Bounded Growth.  
* **ML Context:** **Geometric Probability.**  
  * $\\tan^{-1}(x)$ (Arctan) is often used to squash infinite values into a range of $(-\\pi/2, \\pi/2)$.  
  * Its derivative $\\frac{1}{1+x^2}$ is a "bell curve" shape (Cauchy distribution). This is crucial in **Robust Statistics**—it means extreme outliers ($x=$ huge) have a tiny derivative ($\\approx 0$), so they don't break the model during training.

## ---

**3.6 & 3.7 Selecting Procedures for Calculating Derivatives (Strategy)**

**The Academic Standard:**

* **Skill:** Looking at a messy function like $y \= x^2 \\sin(e^{3x})$ and deciding the "Order of Operations."  
* **Heuristic:** Work from the "Outside In." Is the outermost shell a product? Use Product Rule. Is it a composition? Use Chain Rule.

**The Engineer's Translation:**

* **Concept:** Computational Graphs & Parsing.  
* **Code:** This is exactly how **TensorFlow** parses your code to build a graph. It looks at the structure (AST \- Abstract Syntax Tree) to decide which derivative rules to apply in which order.  
* **Practical Skill:** Being able to debug a "Vanishing Gradient" by realizing your architecture nested too many Sigmoid functions (Chain Rule causing values to approach zero).

## ---

**3.8 Calculating Higher-Order Derivatives**

**The Academic Standard:**

* **Definition:** The derivative of the derivative ($f''(x)$, $f'''(x)$).  
* **Interpretation:**  
  * $f'(x)$: Velocity (Rate of Change).  
  * $f''(x)$: Acceleration (Rate of change of the rate of change) or **Concavity**.

**The Engineer's Translation:**

* **Concept:** Curvature & Momentum.  
* **ML Context:** **The Hessian Matrix.**  
  * In Optimization, the First Derivative (Gradient) tells us *which way* is down.  
  * The Second Derivative ($f''$) tells us *how curved* the valley is.  
  * **Optimization:** If $f''$ is high (steep valley), we must take tiny steps or we will overshoot. If $f''$ is low (flat plain), we can take huge steps. This is the logic behind advanced optimizers like **Newton's Method** and **Adam**.

## ---

**3.9 Further Practice Connecting Derivatives and Limits**

**The Academic Standard:**

* **Skill:** Recognizing that $f'(x)$ is just a special type of Limit.  
* **Question Type:** "Evaluate $\\lim\_{h \\to 0} \\frac{\\sin(\\pi \+ h) \- \\sin(\\pi)}{h}$."  
  * *Trap:* Don't try to solve the limit algebraically\!  
  * *Trick:* Recognize this is just the definition of the derivative for $\\sin(x)$ at $x=\\pi$. The answer is $\\cos(\\pi) \= \-1$.

**The Engineer's Translation:**

* **Concept:** Pattern Recognition.  
* ML Context: Debugging Numerical Instability.  
  Sometimes in code, you see a division by a tiny number (epsilon). You need to recognize if this code block is trying to approximate a derivative (a rate of change) or if it's just a bug. Recognizing the "Limit Definition" structure in code helps you identify the programmer's intent.