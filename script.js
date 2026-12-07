// 1. Historical Shopify net sales in COP

const salesData = [
    { month: "Dec 2025", sales: 15143390 },
    { month: "Jan 2026", sales: 15900606 },
    { month: "Feb 2026", sales: 28134370 },
    { month: "Mar 2026", sales: 37087846 },
    { month: "Apr 2026", sales: 63705070 },
    { month: "May 2026", sales: 56520121 },
    { month: "Jun 2026", sales: 85301720 },
    { month: "Jul 2026", sales: 71790290 },
    { month: "Aug 2026", sales: 48847120 },
    { month: "Sep 2026", sales: 59070283 },
    { month: "Oct 2026", sales: 66263480 },
    { month: "Nov 2026", sales: 86167390 }
];

// 2. Business expense assumptions

const productCost = 0.173;
const minVariableCost = 0.30;
const maxVariableCost = 0.36;
const fixedExpenses = 7411500;

// 3. Test that JavaScript is connected

console.log("JavaScript connected successfully!");
console.table(salesData);

// 4. Format numbers in millions of COP

function formatMillions(value) {
    return "$" + (value / 1000000).toFixed(1) + "M";
}


// 5. Calculate historical sales statistics

const totalSales = salesData.reduce(
    (sum, item) => sum + item.sales, 0
);

const averageSales = totalSales / salesData.length;


// 6. Display statistics on the website

document.getElementById("totalSales").textContent =
    formatMillions(totalSales);

document.getElementById("averageSales").textContent =
    formatMillions(averageSales);


// 7. Create the historical sales chart

const salesChart = document.getElementById("salesChart");

const maxSales = Math.max(
    ...salesData.map(item => item.sales)
);

salesData.forEach((item, index) => {

    const barHeight = (item.sales / maxSales) * 180;

    const recentClass = index >= 6 ? "recent" : "";

    salesChart.innerHTML += `
        <div class="bar-column">

            <span class="bar-value">
                ${(item.sales / 1000000).toFixed(1)}
            </span>

            <div
                class="bar ${recentClass}"
                style="height: ${barHeight}px"
                title="${item.month}: COP ${item.sales.toLocaleString()}"
            ></div>

            <span class="bar-label">
                ${item.month.split(" ")[0]}
            </span>

        </div>
    `;

});


// 8. Compare the two six-month periods

const firstSixMonths = salesData.slice(0, 6);

const lastSixMonths = salesData.slice(6);

const firstPeriodSales = firstSixMonths.reduce(
    (sum, item) => sum + item.sales, 0
);

const lastPeriodSales = lastSixMonths.reduce(
    (sum, item) => sum + item.sales, 0
);

const salesGrowth =
    ((lastPeriodSales - firstPeriodSales) /
    firstPeriodSales) * 100;


// 9. Display the analytical interpretation

document.getElementById("salesInsight").textContent =
    `Net sales increased by ${salesGrowth.toFixed(1)}% ` +
    `between the first and second six-month periods. ` +
    `The most recent six months are used to establish ` +
    `the baseline simulation assumptions because they ` +
    `better reflect current business activity.`;


// 10. Uniform probability distribution

function randomUniform(min, max) {

    return min + Math.random() * (max - min);

}


// 11. Triangular probability distribution

function randomTriangular(min, mode, max) {

    const u = Math.random();

    const probability = (mode - min) / (max - min);

    if (u < probability) {

        return min + Math.sqrt(
            u * (max - min) * (mode - min)
        );

    } else {

        return max - Math.sqrt(
            (1 - u) * (max - min) * (max - mode)
        );

    }

}


// 12. Monthly operating profit model

function calculateProfit(revenue, cogs, variableCost, fixed) {

    return revenue * (1 - cogs - variableCost) - fixed;

}

// 13. Execute the Monte Carlo simulation

function runMonteCarlo(event) {

    event.preventDefault();

    // Retrieve the user's input values

    const min = Number(
        document.getElementById("minRevenue").value
    );

    const mode = Number(
        document.getElementById("modeRevenue").value
    );

    const max = Number(
        document.getElementById("maxRevenue").value
    );

    const cogs = Number(
        document.getElementById("cogs").value
    ) / 100;

    const variableMin = Number(
        document.getElementById("minVariable").value
    ) / 100;

    const variableMax = Number(
        document.getElementById("maxVariable").value
    ) / 100;

    const fixed = Number(
        document.getElementById("fixedCost").value
    );

    const trials = Number(
        document.getElementById("trials").value
    );

    const error = document.getElementById("simulationError");

    error.textContent = "";


    // Validate the assumptions

    if (min > mode || mode > max || min >= max) {

        error.textContent =
            "Revenue must satisfy minimum ≤ mode ≤ maximum, " +
            "with maximum greater than minimum.";

        return;

    }

    if (variableMin > variableMax) {

        error.textContent =
            "Minimum variable cost cannot exceed maximum.";

        return;

    }

    if (cogs + variableMax >= 1) {

        error.textContent =
            "Combined variable costs must be below 100%.";

        return;

    }


    // Create an empty array for simulated profits

    const profits = [];


    // Repeat the simulation

    for (let i = 0; i < trials; i++) {

        const revenue = randomTriangular(min, mode, max);

        const variableCost = randomUniform(
            variableMin, variableMax
        );

        const profit = calculateProfit(
            revenue, cogs, variableCost, fixed
        );

        profits.push(profit);

    }


    // Calculate the mean

    const mean = profits.reduce(
        (sum, value) => sum + value, 0
    ) / trials;


    // Calculate the probability of financial loss

    const losses = profits.filter(
        value => value < 0
    ).length;

    const lossProbability = losses / trials;


    // Sort the results to calculate percentiles

    profits.sort((a, b) => a - b);

    const p5 = profits[Math.ceil(trials * 0.05) - 1];

    const p95 = profits[Math.ceil(trials * 0.95) - 1];


    // Display the results

    document.getElementById("meanProfit").textContent =
        formatMillions(mean);

    document.getElementById("lossProbability").textContent =
        (lossProbability * 100).toFixed(2) + "%";

    document.getElementById("percentile5").textContent =
        formatMillions(p5);

    document.getElementById("percentile95").textContent =
        formatMillions(p95);

    document.getElementById("simulationStatus").textContent =
        trials.toLocaleString() +
        " simulations completed successfully.";


    // Generate an interpretation

    document.getElementById("simulationInsight").textContent =
        `Under the selected assumptions, the expected monthly ` +
        `operating profit is ${formatMillions(mean)} COP. ` +
        `${(lossProbability * 100).toFixed(2)}% of simulated ` +
        `months resulted in an operating loss. ` +
        `The middle 90% of outcomes fall approximately between ` +
        `${formatMillions(p5)} and ${formatMillions(p95)} COP. ` +
        `These estimates depend on the model assumptions ` +
        `and do not guarantee future profitability.`;


    // Draw the histogram

    drawHistogram(profits);


    // Log the results for debugging

    console.log({
        trials,
        mean,
        losses,
        lossProbability,
        p5,
        p95
    });

}

// 14. Generate the profit histogram

function drawHistogram(profits) {

    const chart = document.getElementById("profitChart");

    const axis = document.getElementById("profitAxis");

    chart.innerHTML = "";
    axis.innerHTML = "";

    const min = Math.min(profits[0], 0);

    const max = Math.max(profits[profits.length - 1], 0);

    const binCount = 24;

    const binWidth = (max - min) / binCount || 1;

    const bins = new Array(binCount).fill(0);


    // Group simulated profits into intervals

    profits.forEach(profit => {

        let index = Math.floor(
            (profit - min) / binWidth
        );

        index = Math.min(index, binCount - 1);

        bins[index]++;

    });


    // Find the highest frequency

    const maxFrequency = Math.max(...bins);


    // Create the histogram bars

    bins.forEach((frequency, index) => {

        const midpoint =
            min + (index + 0.5) * binWidth;

        const bar = document.createElement("div");

        bar.className = "histogram-bar";

        if (midpoint < 0) {

            bar.classList.add("loss");

        }

        bar.style.height =
            (frequency / maxFrequency) * 100 + "%";

        bar.title =
            formatMillions(min + index * binWidth) +
            " to " +
            formatMillions(min + (index + 1) * binWidth) +
            ": " + frequency + " simulations";

        chart.appendChild(bar);

    });


    // Display five horizontal axis labels

    for (let i = 0; i <= 4; i++) {

        const value = min + (max - min) * i / 4;

        const label = document.createElement("span");

        label.textContent = formatMillions(value);

        axis.appendChild(label);

    }

}


// 15. Connect the HTML form to the simulation

document.getElementById("simulationForm")
    .addEventListener("submit", runMonteCarlo);


// 16. Predefined revenue scenarios

const scenarios = {

    baseline: {
        min: 48847120,
        mode: 69026885,
        max: 86167390,
        description:
            "Based on the most recent six months of Shopify sales."
    },

    historical: {
        min: 15143390,
        mode: 57795202.5,
        max: 86167390,
        description:
            "Based on all twelve months of historical Shopify sales."
    },

    stress: {
        min: 8000000,
        mode: 20000000,
        max: 40000000,
        description:
            "Hypothetical scenario representing a substantial decline in revenue."
    }

};


// 17. Update inputs when a scenario is selected

document.getElementById("revenueScenario")
    .addEventListener("change", function () {

        const scenario = scenarios[this.value];


        // Update the read-only revenue fields

        document.getElementById("minRevenue").value =
            scenario.min;

        document.getElementById("modeRevenue").value =
            scenario.mode;

        document.getElementById("maxRevenue").value =
            scenario.max;

// Update the visible revenue figures

document.getElementById("displayMinRevenue")
    .textContent =
        "$" + (scenario.min / 1000000).toFixed(2) + "M";

document.getElementById("displayModeRevenue")
    .textContent =
        "$" + (scenario.mode / 1000000).toFixed(2) + "M";

document.getElementById("displayMaxRevenue")
    .textContent =
        "$" + (scenario.max / 1000000).toFixed(2) + "M";
        
        // Update the scenario description

        document.getElementById("scenarioDescription")
            .textContent = scenario.description;


        // Clear previous simulation results

        ["meanProfit", "lossProbability",
         "percentile5", "percentile95"].forEach(id => {

            document.getElementById(id).textContent = "—";

        });


        // Clear the previous histogram

        document.getElementById("profitChart")
            .innerHTML = "";

        document.getElementById("profitAxis")
            .innerHTML = "";


        // Clear previous error messages

        document.getElementById("simulationError")
            .textContent = "";


        // Reset the interpretation

        document.getElementById("simulationInsight")
            .textContent =
                "Run the selected scenario to generate its interpretation.";


        // Update the simulation status

        document.getElementById("simulationStatus")
            .textContent =
                "Scenario selected. Run the simulation to generate results.";

    });
