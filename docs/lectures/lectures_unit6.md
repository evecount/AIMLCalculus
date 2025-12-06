Here is **Unit 6**, the "Aggregation" unit. This moves from looking at the *moment* (differentiation) to looking at the *whole* (integration).

**Save this file as:** lectures\_unit6.md

# ---

**Unit 6: Integration & Accumulation of Change**

**The Calculus of Aggregation (Total Impact)**

*Audio Cue: "Welcome to Unit 6\. In the previous units, we smashed systems into tiny pieces to see how they changed. Now, we are going to glue them back together. Integration is the math of adding up a million tiny things to see the big picture."*

## ---

**6.1 Accumulation of Change**

### **👁️ Visual Concept**

![Image of polar coordinates area integration][image1]

Shutterstock

Explore

(Note: While this image shows polar coordinates, the concept of summing slices is universal.)  
The Concept:

* **Derivative:** Velocity (Miles per Hour).  
* **Integral:** Distance (Total Miles Traveled).  
* **Visual:** The **Area Under the Curve** represents the total accumulated amount.

### **🎧 The Lecture**

If I tell you your speedometer read 60mph for 2 hours, you know you went 120 miles.  
You just did an integral in your head.  
You took a Rate ($60$) and multiplied it by a Duration ($2$).  
Integration is just "Multiplication for wobbly lines."  
If your speed changed every second, you can't just multiply $60 \\times 2$. You have to multiply the speed at second \#1, plus the speed at second \#2, plus second \#3...  
Integration is the sum of those infinite tiny multiplications.

### **🛠 The Engineer's Lab**

Data Aggregation (SQL):  
In Data Engineering, Integration is just a SUM().  
If you have a table of users\_per\_minute (a rate), and you want total\_users, you integrate.

SQL

SELECT SUM(users\_per\_minute) FROM traffic\_logs;

## ---

**6.2 & 6.3 Riemann Sums (Approximating Area)**

### **👁️ Visual Concept**

The Rectangle Method:  
We can't calculate the area of a curved blob easily.  
So we fill it with rectangles.

* **LRAM:** Use the Left corner height.  
* **RRAM:** Use the Right corner height.  
* **Trapezoidal:** Connect the dots diagonally (Better fit).

### **🎧 The Lecture**

How does a computer calculate an integral? It cheats.  
It turns the smooth curve into a staircase (Rectangles).  
It calculates Height \* Width for every step and adds them up.  
This is called a Riemann Sum.  
As you make the steps thinner and thinner (Limit as $n \\to \\infty$), the jagged staircase becomes the smooth curve, and the approximation becomes exact.

### **🛠 The Engineer's Lab**

AUC (Area Under the Curve):  
In ML, we evaluate classifiers using the ROC Curve.  
The metric "AUC" stands for Area Under the Curve.  
Since the curve is just a set of data points, we literally use the Trapezoidal Riemann Sum (numpy.trapz) to calculate the score.

## ---

**6.4 & 6.7 The Fundamental Theorem of Calculus (FTC)**

### **👁️ Visual Concept**

The Big Reveal:  
Integration and Differentiation are opposites.

1. **Evaluation:** $\\int\_a^b f'(x) dx \= f(b) \- f(a)$.  
2. **Inverse:** $\\frac{d}{dx} \\int\_a^x f(t) dt \= f(x)$.

### **🎧 The Lecture**

This is the "Undo Button."  
Part 1 says: If you sum up all the little changes (derivatives) from Start to Finish, the result is just the difference between the Finish and the Start.  
Think about it: If you sum up every footstep you took today, the total equals your Final Position minus your Starting Position.  
Part 2 says: If you integrate a function and then immediately differentiate it, you get the original function back.

### **🛠 The Engineer's Lab**

Conservative Fields:  
In Physics and Energy-based Models, the path doesn't matter.  
Because of the FTC, the energy cost of moving from State A to State B is just Energy(B) \- Energy(A). You don't need to simulate the journey; you just need the endpoints.

## ---

**6.5 Accumulation Functions**

### **👁️ Visual Concept**

The "So Far" Graph:

$$F(x) \= \\int\_0^x f(t) dt$$

* $f(t)$ is the "Rainfall Rate" today.  
* $F(x)$ is the "Total Water in the Bucket" up to day $x$.

### **🎧 The Lecture**

An "Accumulation Function" is a function defined by an integral.  
It tracks a running total.

* If $f(t)$ is positive (raining), the bucket level $F(x)$ is **Increasing**.  
* If $f(t)$ is zero (stopped raining), the bucket level is **Constant** (Flat).  
* If $f(t)$ is negative (evaporating), the bucket level is Decreasing.  
  Analyzing the Rate ($f$) tells you the shape of the Total ($F$).

### **🛠 The Engineer's Lab**

CDF (Cumulative Distribution Function):  
In Statistics, $f(x)$ is the probability of a specific event (The Bell Curve).  
$F(x)$ is the integral: "What is the probability that the result is less than or equal to x?"  
We use this to calculate p-values.

## ---

**6.6 Properties of Definite Integrals**

### **👁️ Visual Concept**

**The Rules of the Game:**

1. **Additivity:** $\\int\_a^c \= \\int\_a^b \+ \\int\_b^c$. (Area A \+ Area B \= Total Area).  
2. **Reversal:** $\\int\_a^b \= \-\\int\_b^a$. (Walking backwards un-does the distance).  
3. **Zero Width:** $\\int\_a^a \= 0$. (A line has no area).

### **🎧 The Lecture**

Integration is modular.  
If you need to calculate the total revenue for the year, you can calculate Q1, Q2, Q3, and Q4 separately and just add them up.  
This seems obvious, but it's the mathematical proof that allows Parallel Computing. You can split a massive integral across 100 GPUs and sum the results.

## ---

**6.8 \- 6.10 Finding Antiderivatives (Basic Rules)**

### **👁️ Visual Concept**

Jeopardy Math:  
I give you the Answer ($2x$), you give me the Question ($x^2$).  
Notation: $\\int f(x) dx \= F(x) \+ C$.  
The \+C: The "Ghost Constant." Since the derivative of 5 is 0, we don't know if the original function had a \+5, \+10, or \+0. We just write $+C$.

### **🎧 The Lecture**

Differentiation is a science (follow the rules). Integration is an Art (guess the pattern).  
You see $\\cos(x)$. You ask: "Who has a derivative of $\\cos(x)$?"  
Answer: $\\sin(x)$.  
You see $x^3$. You ask: "Who has a derivative of $x^3$?"  
Answer: $\\frac{1}{4}x^4$. (Reverse Power Rule: Add 1 to exponent, divide by new exponent).  
Don't forget the \+ C. It represents the "Initial Condition" or "Bias."

## ---

**6.11 U-Substitution**

### **👁️ Visual Concept**

The Reverse Chain Rule:  
When you see a function inside another function ($e^{x^2}$) multiplied by its derivative ($2x$).  
Method: Rename the messy inside part "$u$".

### **🎧 The Lecture**

This is a "Change of Variables."  
The integral is messy in terms of $x$.  
So we switch to a new coordinate system, $u$.  
If we choose $u$ correctly, the messy integral simplifies into something easy.  
Example: $\\int 2x \\cdot \\cos(x^2) dx$.  
Let $u \= x^2$. Then $du \= 2x dx$.  
The integral becomes $\\int \\cos(u) du$. Easy\! $\\sin(u) \+ C$.  
Switch back: $\\sin(x^2) \+ C$.

### **🛠 The Engineer's Lab**

Feature Engineering:  
This is mentally similar to transforming your dataset.  
If your data is hard to process linearly, you apply a transformation (log, square root).  
You process it in the "Transformed Space" ($u$), then map it back to the real world ($x$).

## ---

**6.12 Long Division & Completing the Square**

### **👁️ Visual Concept**

Algebraic Cleanup:  
Sometimes you can't integrate because the fraction is ugly.

* **Top Heavy:** $\\frac{x^3}{x+1}$. Use Long Division to make it $x^2 \- x \+ 1 \- \\frac{1}{x+1}$.  
* **Quadratic Bottom:** $\\frac{1}{x^2+4x+5}$. Complete the square to make it $\\frac{1}{(x+2)^2 \+ 1}$. (Now it looks like Arctan\!)

### **🎧 The Lecture**

This isn't calculus. It's janitorial work.  
Before you can apply the elegant rules of integration, you have to scrub the equation.  
If the numerator is bigger than the denominator, divide it out.  
If the denominator is a messy quadratic, force it into a perfect square.  
You are massaging the data into a format that fits your known rules.

## ---

**6.13 Integration by Parts**

### **👁️ Visual Concept**

The Reverse Product Rule:  
Formula: $\\int u dv \= uv \- \\int v du$.  
Mnemonic: "Ultra Violet \- Voodoo."

### **🎧 The Lecture**

What do you do when two unrelated functions are multiplied, like $x \\cdot \\sin(x)$? U-Sub won't work.  
We use Integration by Parts.  
It trades a hard integral ($\\int u dv$) for a potentially easier one ($\\int v du$).  
It’s a strategic exchange. You agree to differentiate one part ($x \\to 1$) and integrate the other ($\\sin \\to \-\\cos$), hoping the result is simpler.

### **🛠 The Engineer's Lab**

Expectation Maximization:  
In advanced Probabilistic ML, deriving the update rules often involves taking the expected value of a product. We use Integration by Parts to shift the derivative from the probability density function onto the loss function.

## ---

**6.14 Linear Partial Fractions**

### **👁️ Visual Concept**

Breaking the Rock:  
Split a big fraction into little ones.

$$\\frac{1}{(x-2)(x+3)} \\rightarrow \\frac{A}{x-2} \+ \\frac{B}{x+3}$$

### **🎧 The Lecture**

Complex systems are hard to analyze.  
Partial Fraction Decomposition breaks a complex interaction into independent components.  
Instead of integrating the monster fraction, we calculate $A$ and $B$, then integrate the simple logs: $A \\ln|x-2| \+ B \\ln|x+3|$.

### **🛠 The Engineer's Lab**

Independent Component Analysis (ICA):  
Conceptually, this is about signal separation. We are taking a mixed signal and mathematically proving it is just the sum of two simple, independent sources.

## ---

**6.15 Improper Integrals**

### **👁️ Visual Concept**

**Infinite Areas:**

* **Type 1:** Going to Infinity ($\\int\_1^\\infty \\frac{1}{x^2} dx$).  
* Type 2: Hitting a Wall ($\\int\_0^1 \\frac{1}{\\sqrt{x}} dx$). (Undefined at 0).  
  Method: Replace the problem spot with $b$, then take the Limit as $b \\to \\infty$.

### **🎧 The Lecture**

Can an infinite shape have a finite area?  
Yes.  
Think of the function $1/x^2$. It gets thin very fast.  
If you paint the area under the curve all the way to infinity, you will only need a finite amount of paint (Limit \= 1).  
But $1/x$ gets thin too slow. You would need infinite paint (Divergent).  
This distinguishes "Short Tail" distributions (Safe) from "Long Tail" distributions (Dangerous).

### **🛠 The Engineer's Lab**

Model Convergence:  
In Reinforcement Learning, we sum up infinite future rewards.  
We multiply by a discount factor to force the "Improper Integral" to converge.  
If we didn't, the value of the game state would be Infinity, and the AI couldn't compare choices.

[image1]: <data:image/png;base64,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JeczhCgKZeXKvhClluJ1113ndrt5FcTJRynImSfxcIrGo48++gc/+MHKlSt37dpFKdjc3EzNU4rezriWlpba2tpXXnnl+uuvnz17dlFRET2VfH5+Wnr+xIilgWecccbBgwfVFwcDIURNyZkJIYpCWbnsG6LU2qO0o9uenp4tW7ZQFubn57sFanRysHk8Ho60U0455fe//31rays9hB+rPt2RxOIoX/X4lmG+3bNnz69//WsKV27pcr4Gg0F+DXT7uc99bseOHfTZys3I/f39Cc+duxCiphCiKJQtynYhSqsUjkDKzhNOOIGii1c1vFmV79DtvffeS5HJD+E9o4m5NZI9lxSEMlApkun1cDoSfm0kHA6fddZZfr+fcp1fXkGB8flSppaWltIr6e7uVp83JyFETfF8oyFEUShrl5VDlNt8usg8QqG4cuVKauHl5eVp8QafU7j88ssbGxsHPtoq+COtrKyUr5kdddRRF1xwATdt5ccu33KOQIiakjMKQhSFsnJZOUR1ESoUM9/85jcpfrh3j1y3TJ48uaOjQzZM9XhcWYp8bfxG6M6uXbtOPfXUUCikiYYpvS+v1/vss882Nzfn4DZehKgphCgKZYuycoguW7aMk4b3cVLeuFyu1atXR6PR7u5ujhw+8kTua7QmuRrkj5d77dJbKCwsND50p5PfILFse3qMIERNIURRKFuUdUKUGmr811tbW7n7K2+2Za+88ooe78iTHbjrry7SlN8j90uiTOU3297ermd7FySEqCk56yNEUSgrl0VClIKEMuNLX/qSXHXw7sPrr7+eJ+BuOwMfZHvyNwEfUfP73/+e3nVBQUEwGKT29/Tp0/V4r6hshRA1hRBFoWxRGQlRPjSF7nR0dOhidUGxQS0waopxdqoPyCX0ybz22muJXZB2796tTpQtcvqbTk1+/QhRFMrKNc4hyisEuqWG1y9+8QteS3CPoUAg8O6771KTNPmIlJzCR7K2tLRQO5U7Us2aNUudKFsgRE0hRFEoW9Q4hyi7//77XS4Xn0iPWp8TJ05sa2vr6uri+OQjL9XH5BL5S4LuNDQ0ZPFBpQhRUwhRFMoWNdYhmtgViNYGkydPlisHQmnK02RTjyEYOoSoKbmQIERRKCvXWIeoLjJyyZIlvEKgdqff71+8eLGesMFWHkwJuQYhagohikLZosYiRHmvni7i85RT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>