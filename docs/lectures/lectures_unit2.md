Here is the **re-engineered Unit 2**, fully optimized for your Read-Along sessions.

**Save this file as:** lectures\_unit2.md

# ---

**Unit 2: Differentiation**

**The Calculus of Sensitivity & Learning**

*Audio Cue: "Welcome to Unit 2\. In Unit 1, we learned how to walk up to the edge of a cliff. Now, in Unit 2, we jump. We are going to measure exactly how fast we are falling at every single millisecond. This isn't just math; this is the engine of Machine Learning."*

## ---

**2.1 Average vs. Instantaneous Rate of Change**

### **👁️ Visual Concept**

* **Average Rate (Secant):** A line connecting two points far apart.  
* **Instantaneous Rate (Tangent):** A line that just grazes the curve at one single point.

### **🎧 The Lecture**

Imagine you are driving a car.  
The Average Rate is simple algebra: You drove 100 miles in 2 hours. Your average speed was 50 mph. Easy.  
But the Instantaneous Rate is what your speedometer shows right now. It might be 80 mph, it might be 0\.  
Calculus is the magic trick of shrinking the time window—from 2 hours, to 1 minute, to 1 second, to zero. When the time gap vanishes, the "Secant" line becomes the "Tangent" line.

### **🛠 The Engineer's Lab**

**Batch vs. Stochastic:**

* **Average Rate:** In ML, calculating the error over a batch of 100 images is an "Average Rate" of change.  
* **Instantaneous Rate:** Calculating the error on a single image is the "Instantaneous" signal we use to nudge the weights.

## ---

**2.2 Defining the Derivative (The Limit Definition)**

### **👁️ Visual Concept**

The Source Code:

$$f'(x) \= \\lim\_{h \\to 0} \\frac{f(x+h) \- f(x)}{h}$$

* **Rise:** $f(x+h) \- f(x)$  
* **Run:** $h$ (which is shrinking to 0\)

### **🎧 The Lecture**

This formula is the definition of the derivative. Do not just memorize it; read it.  
It says: "Go a tiny step into the future ($x+h$). Subtract where you are now ($f(x)$). Then divide by that tiny step ($h$)."  
It is literally "Rise over Run."  
But because $h$ is approaching zero, we aren't measuring a discrete step. We are measuring the intent to move.  
We call this $f'(x)$ (f-prime) or $\\frac{dy}{dx}$.

### **🛠 The Engineer's Lab**

Gradient Checking:  
In Python, this formula is how we unit-test our neural networks.

Python

def check\_gradient(f, x, epsilon=1e-5):  
    \# The Limit Definition in code  
    rise \= f(x \+ epsilon) \- f(x)  
    run \= epsilon  
    return rise / run

## ---

**2.3 Estimating Derivatives at a Point**

### **👁️ Visual Concept**

* **The Table:**  
  * $x$: 1, 2, 3  
  * $y$: 2, 4, 8  
* **The Goal:** Slope at $x=2$.  
* **The Trick:** Look at neighbors ($x=1$ and $x=3$).

### **🎧 The Lecture**

Real-world data is jagged. You rarely have a perfect formula.  
If I ask you "How fast is the stock market changing at noon?", you look at the price at 11:59 and 12:01.  
You draw a line between the past and the future to guess the present.  
This is called the Central Difference Approximation. It's often more accurate than just looking at the past alone.

## ---

**2.4 Differentiability & Continuity**

### **👁️ Visual Concept**

* **Smoothness:** A derivative requires a smooth ride.  
* **The Deal Breakers:**  
  1. **Discontinuity:** A jump or hole. (Can't measure slope if the road ends).  
  2. **Sharp Corner:** A V-shape. (Slope is undefined at the point).  
  3. **Vertical Tangent:** A cliff. (Slope is infinite).

### **🎧 The Lecture**

"Differentiable" is just a fancy word for "Smooth."  
If you are on a roller coaster, you want the track to be differentiable.  
If the track has a sharp corner (like the letter V), you would crash. At that exact sharp point, the slope is confused—is it going down or up? It's neither. It's undefined.  
Crucial Rule: If you are Differentiable, you must be Continuous. But you can be Continuous (connected) without being Differentiable (smooth).

### **🛠 The Engineer's Lab**

ReLU:  
The Rectified Linear Unit (ReLU) function ($y=max(0,x)$) is the most popular activation function in AI.  
It has a sharp corner at 0\.  
Technically, it is not differentiable at 0\.  
In practice, we "cheat" and tell the computer: "If x is 0, just say the slope is 0."

## ---

**2.5 The Power Rule**

### **👁️ Visual Concept**

The Shortcut:

$$\\frac{d}{dx}(x^n) \= n \\cdot x^{n-1}$$

* Drop the power down.  
* Subtract one from the exponent.  
* $x^5 \\rightarrow 5x^4$

### **🎧 The Lecture**

This is the moment Calculus becomes easy. You can stop using the Limit Definition.  
We found a pattern. If you have $x$ to the power of anything, just drop the exponent to the front and lower the power by one.  
$x^2$ becomes $2x$.  
$x^{100}$ becomes $100x^{99}$.  
It even works for negative powers: $x^{-1}$ becomes $-1x^{-2}$.  
It works for fractions: $\\sqrt{x}$ is $x^{0.5}$, so it becomes $0.5x^{-0.5}$.

## ---

**2.6 & 2.7 Linearity (Sum & Constant Rules)**

### **👁️ Visual Concept**

Divide and Conquer:

$$\\frac{d}{dx}(5x^2 \+ 3x) \= \\frac{d}{dx}(5x^2) \+ \\frac{d}{dx}(3x)$$

### **🎧 The Lecture**

Calculus is "Linear." That means it respects addition.  
If you have a giant, messy equation with 50 terms added together, don't panic.  
Just cover up 49 of them. Solve the first one. Then solve the second one.  
You can treat every term as its own little island, solve it, and then add the answers back together.  
ML Context: This allows us to calculate "Style Loss" and "Content Loss" separately and just sum up the gradients.

## ---

**2.8 Derivatives of Cos, Sin, e^x, and ln(x)**

### **👁️ Visual Concept**

**The Holy Quaternity:**

1. $\\sin(x) \\rightarrow \\cos(x)$  
2. $\\cos(x) \\rightarrow \-\\sin(x)$ (Negative\!)  
3. $e^x \\rightarrow e^x$ (Identical)  
4. $\\ln(x) \\rightarrow \\frac{1}{x}$

### **🎧 The Lecture**

These are the elements of the universe.  
Sine and Cosine are a dance. The slope of a wave is another wave. Just remember: Derivative of Cosine is Negative Sine. (C implies negative).  
$e^x$ is the "Indestructible Function." Its slope is equal to its height. If it is 5 feet tall, it is growing at 5 feet per minute. It describes viral growth.  
$\\ln(x)$ is the "Dampener." Its derivative is $1/x$. As $x$ gets huge, the slope gets tiny. This helps us squash big numbers.

## ---

**2.9 The Product Rule**

### **👁️ Visual Concept**

Multiplying two functions: $f \\cdot g$  
Formula:

$$f'g \+ fg'$$

"Left d-Right, plus Right d-Left"

### **🎧 The Lecture**

Intuition time. If you have two changing boxes multiplied together—say, Length and Width—how does the Area change?  
It's not just $L' \\times W'$.  
It is a mix. The change in Length times the current Width... PLUS the change in Width times the current Length.  
You have to account for both changing at the same time.

## ---

**2.10 The Quotient Rule**

### **👁️ Visual Concept**

Dividing functions: $\\frac{f}{g}$  
Formula:

$$\\frac{g \\cdot f' \- f \\cdot g'}{g^2}$$

"Lo d-Hi minus Hi d-Lo, over Lo Lo"

### **🎧 The Lecture**

This is the ugly one.  
Because Division is the opposite of Multiplication, we use a Minus sign instead of a Plus.  
Mnemonic: "Lo d-Hi minus Hi d-Lo."  
Take the Bottom (Lo), times derivative of Top (d-Hi). Subtract Top (Hi) times derivative of Bottom (d-Lo).  
Then divide the whole mess by the Bottom squared (Lo Lo).  
Pro Tip: Engineers hate this rule. We often rewrite $\\frac{f}{g}$ as $f \\cdot g^{-1}$ just so we can use the Product Rule instead.

## ---

**2.11 Derivatives of Tangent, Cotangent, Secant**

### **👁️ Visual Concept**

* $\\tan(x) \\rightarrow \\sec^2(x)$  
* $\\sec(x) \\rightarrow \\sec(x)\\tan(x)$

### **🎧 The Lecture**

These are rare in basic ML, but critical in Physics Engines.  
If you are coding a robot arm, you deal with angles.  
The relationship between the angle of the arm ($\\tan \\theta$) and the speed of the motor involves these derivatives.  
Memorize $\\tan \\rightarrow \\sec^2$. It shows up the most.  
Note that Secant is the "expander." Its derivative gets bigger and bigger as the angle grows.