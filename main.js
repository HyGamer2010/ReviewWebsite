var problem_title
var problem_element
var answer_element
var jump_to_number

var current_problem = 0

var problems = null

document.addEventListener("DOMContentLoaded", (event) => {
    problem_title = document.getElementById("problem_title")
    problem_element = document.getElementById("problem")
    answer_element = document.getElementById("answer")
    jump_to_number = document.getElementById("to_question")
})

async function fetch_problems(){
    var file = await fetch("problems.json")
    problems = await file.json()
    set_elements()
}
function jump_to(){
    current_problem = Math.min(jump_to_number.value - 1, problems.length - 1);
    set_elements()
}
function next(){
    current_problem = Math.min(current_problem + 1, problems.length - 1);
    set_elements()
}
function set_hidden(id, hidden){
    document.getElementById(id).hidden = hidden;
}
function set_elements(){
    var problem = problems[current_problem]
    problem_title.innerHTML = problem.Title

    var html = ""
    for(var line of problem.Problem){
        html += `${line}<br>`
    }
    problem_element.innerHTML = html

    html = ""
    for(var line of problem.Answer){
        html += `${line}<br>`
    }
    answer_element.innerHTML = html
    answer_element.hidden = true

    renderMath();
}
async function renderMath(){
    await MathJax.typesetPromise()
}
function draw_graph(id, xaxis, yaxis, funcs_with_interval){
    console.log("draw")
    data = []
    for(func of funcs_with_interval){
        if(func[1] == "oo"){
            data.push({
                fn: func[0],
                color: '#0071e3',
                graphType: 'polyline'
            })
        }
        else{
            for(i = 0; i < 2; i++){
                if(func[1][i] == "oo"){
                    func[1][i] = i == 0 ? -100000 : 100000
                }
            }
            data.push({
                fn: func[0],
                color: '#0071e3',
                graphType: 'polyline',
                range: func[1]
            })
        }
    }

    var container = document.querySelector("#" + id)

    functionPlot({
        target: "#" + id,
        width: container.clientWidth,
        height: container.clientWidth,
        grid: true,
        xAxis: xaxis,
        yAxis: yaxis,
        data: data
    })
}

fetch_problems()