Here is **Unit 3**, the "Deep Learning" unit. This is the most critical file for your future work in Neural Networks.

**Save this file as:** lectures\_unit3.md

# ---

**Unit 3: Composite, Implicit, & Inverse Differentiation**

**The Calculus of Deep Systems (The Chain Rule)**

*Audio Cue: "Welcome to Unit 3\. This is the big one. If Unit 2 was about the engine, Unit 3 is about the transmission. We are going to learn how to connect functions together to build massive systems. This is the mathematics of Backpropagation."*

## ---

**3.1 & 3.2 The Chain Rule**

### **👁️ Visual Concept**

The Architecture:

$$y \= f(g(x))$$

The Formula:

$$\\frac{dy}{dx} \= f'(g(x)) \\cdot g'(x)$$

* **Mnemonic:** "Derivative of the Outside (keep inside same) $\\times$ Derivative of the Inside."  
* **Leibniz Notation:** $\\frac{dy}{dx} \= \\frac{dy}{du} \\cdot \\frac{du}{dx}$ (It looks like multiplying fractions).

### **🎧 The Lecture**

Imagine a set of gears.  
Gear A turns Gear B. Gear B turns Gear C.  
If A turns twice as fast, B might turn 4 times as fast. If B turns 4 times as fast, C might turn 8 times as fast.  
How does A affect C? You multiply the ratios. $2 \\times 4 \= 8$.  
The Chain Rule says: To differentiate a "function inside a function" (like layers in a neural net), you simply multiply their individual derivatives.  
You peel the onion from the outside in. Differentiate the shell, then multiply by the derivative of the core.

### **🛠 The Engineer's Lab**

Backpropagation:  
This is the single most important algorithm in AI.  
A Deep Neural Network is just a massive composite function: $y \= \\text{Layer}\_5(\\text{Layer}\_4(\\dots \\text{Layer}\_1(x)))$.  
To know how the Input ($x$) affects the Output ($y$), we just multiply the gradients of every layer together.

Python

\# The Chain Rule in PyTorch  
\# dy/dx \= dy/du \* du/dx  
total\_gradient \= gradient\_layer\_2 \* gradient\_layer\_1

## ---

**3.3 Implicit Differentiation**

### **👁️ Visual Concept**

The Problem:  
$x^2 \+ y^2 \= 25$  
Here, $y$ is not isolated. It is mixed up with $x$.  
The Solution:  
Treat $y$ as a "hidden function" $y(x)$. Whenever you differentiate a $y$, a little flag called $\\frac{dy}{dx}$ pops out.

### **🎧 The Lecture**

Sometimes you can't solve for $y$.  
If you have a circle ($x^2 \+ y^2 \= 25$), $y$ is trapped.  
We use "Implicit Differentiation." We walk through the equation left to right.  
We differentiate $x^2$ normally ($2x$).  
But when we hit $y^2$, we differentiate it ($2y$) AND we acknowledge that $y$ depends on $x$ by multiplying by the Chain Rule term ($\\frac{dy}{dx}$).  
Then, you just use algebra to solve for that flag ($\\frac{dy}{dx}$).

### **🛠 The Engineer's Lab**

Decision Boundaries:  
In Classification, the line separating "Cat" from "Dog" is often a complex shape defined implicitly (like a loop).  
We use implicit differentiation to find the "Normal Vector" (perpendicular slope) to that boundary. This vector tells us the fastest way to push a data point from "Cat" territory into "Dog" territory (used in Adversarial Attacks).

## ---

**3.4 Differentiating Inverse Functions**

### **👁️ Visual Concept**

The Mirror:  
If $(a, b)$ is on the graph of $f$...  
Then $(b, a)$ is on the graph of $f^{-1}$.  
The Slope:  
The slopes are reciprocals.

$$(f^{-1})'(b) \= \\frac{1}{f'(a)}$$

If the original is steep ($m=5$), the inverse is shallow ($m=1/5$).

### **🎧 The Lecture**

Think of an Encoder and a Decoder.  
Function $f$ turns a Message ($a$) into a Code ($b$).  
Function $f^{-1}$ turns the Code ($b$) back into the Message ($a$).  
Calculus tells us: If a tiny change in the Message creates a huge change in the Code (Steep Slope), then...  
A huge change in the Code will create only a tiny change in the recovered Message (Shallow Slope).  
They balance each other out.

### **🛠 The Engineer's Lab**

GANs (Generative Adversarial Networks):  
We map real images to a "Latent Space" (code) and back.  
Understanding how the sensitivity flips when you invert the function is crucial for training stability. If the Encoder is too sensitive (slope $\\to \\infty$), the Decoder will be dead (slope $\\to 0$).

## ---

**3.5 Inverse Trigonometric Functions**

### **👁️ Visual Concept**

**The Big Three:**

1. $\\arcsin(x) \\rightarrow \\frac{1}{\\sqrt{1-x^2}}$  
2. $\\arctan(x) \\rightarrow \\frac{1}{1+x^2}$ **(Memorize This One\!)**  
3. $\\text{arcsec}(x) \\rightarrow \\frac{1}{|x|\\sqrt{x^2-1}}$

### **🎧 The Lecture**

Focus on Arctan.  
The derivative of $\\arctan(x)$ is $\\frac{1}{1+x^2}$.  
Look at that shape. It's a hill centered at zero.  
It is the "Bell Curve" (specifically the Cauchy distribution).  
It means the rate of change is highest in the middle ($x=0$) and fades away to zero as you go to infinity.  
This is exactly what we want in robust statistics—we want to ignore outliers (infinite values) by giving them zero weight (zero slope).

## ---

**3.6 & 3.7 Selecting Procedures (Strategy)**

### **👁️ Visual Concept**

The Mess:

$$y \= \\sin^3(e^{5x})$$

The Strategy: Outside In.

1. **Power Rule** (Something cubed).  
2. **Trig Rule** (Sine of something).  
3. **Exponential Rule** ($e$ to the something).  
4. **Linear Rule** ($5x$).

### **🎧 The Lecture**

Differentiation is parsing.  
You are the compiler. You look at the structure of the equation.  
Is the outermost shell a Product? Use Product Rule.  
Is it a Composition? Use Chain Rule.  
Don't panic. Just peel the layers one by one.  
$3(\\dots)^2$, then $\\cos(\\dots)$, then $e^{\\dots}$, then $5$.  
Multiply them all together. Done.

### **🛠 The Engineer's Lab**

Computational Graphs:  
This is exactly how TensorFlow and PyTorch work. They build a "Graph" of operations.  
When you call loss.backward(), the library walks backward through this graph, applying the Chain Rule at every node automatically. You are learning the manual version of autograd.

## ---

**3.8 Higher-Order Derivatives**

### **👁️ Visual Concept**

* **$f'(x)$:** Velocity. (How fast are you going?)  
* **$f''(x)$:** Acceleration. (Are you speeding up or slowing down?)  
* **$f'''(x)$:** Jerk. (Is the acceleration getting punchier?)

### **🎧 The Lecture**

The First Derivative tells you the direction (Up or Down).  
The Second Derivative tells you the Curvature (Happy Face or Sad Face).

* If $f'' \> 0$, the curve is a bowl (Concave Up).  
* If $f'' \< 0$, the curve is a hill (Concave Down).  
  In Optimization, we love bowls ($f'' \> 0$) because gravity pulls us to the bottom (the solution). We hate hills ($f'' \< 0$) because we roll away from the solution.

### **🛠 The Engineer's Lab**

The Hessian Matrix:  
In deep learning, the "Second Derivative" is a giant matrix of all possible curvatures called the Hessian.  
If we know the Hessian, we can train models incredibly fast (Newton's Method) because we can "see the shape of the bowl" instead of just feeling the slope with our feet.

## ---

**3.9 Connecting Derivatives and Limits**

### **👁️ Visual Concept**

The Trap:  
Question: Evaluate $\\lim\_{h \\to 0} \\frac{\\cos(\\pi \+ h) \- \\cos(\\pi)}{h}$  
The Fix:  
Don't try to solve the limit\!  
Recognize it. This is just the definition of the derivative for $\\cos(x)$ at $x=\\pi$.  
Answer: $-\\sin(\\pi) \= 0$.

### **🎧 The Lecture**

Math exams love to trick you by writing a derivative in its ugly "Limit form."  
Train your eyes to spot the pattern: $\\frac{f(x+h) \- f(x)}{h}$.  
When you see that structure, your brain should shout "Derivative\!"  
Don't do the algebra. Just take the derivative shortcut.  
Engineer Note: This is pattern matching, a key skill in debugging. Recognizing that a block of messy code is actually just an implementation of a standard algorithm saves you hours of reading.