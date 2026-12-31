const fs = require("node:fs");
const vm = require("node:vm");

const TOPICS = ["Husbandry", "Health & Biosecurity", "Genetics", "ARBA Procedures", "Breeds & Judging"];
const STUDY_TRACKS = ["cloverbud", "junior", "intermediate", "senior", "registrar"];
const source = fs.readFileSync("questions.js", "utf8");
const sandbox = {};

vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: "questions.js" });

const { allQuestions, scenarioQuestions, freeQuestionPlan, selectFreeQuestions } = sandbox.RABBIT_SAVVY_QUESTION_DATA || {};
const sourceQuestions = [...allQuestions, ...scenarioQuestions];
const problems = [];

const ids = new Set();
const prompts = new Set();
sourceQuestions.forEach((question, index) => {
    if (!question || typeof question !== "object") {
        problems.push(`Question ${index + 1} is not an object.`);
        return;
    }
    if (!question.prompt || prompts.has(question.prompt)) problems.push(`Duplicate or missing prompt at question ${index + 1}.`);
    prompts.add(question.prompt);
    if (!question.id || ids.has(question.id)) problems.push(`Duplicate or missing id at question ${index + 1}.`);
    ids.add(question.id);
    if (!Array.isArray(question.options) || question.options.length < 2) problems.push(`Question ${index + 1} has invalid options.`);
    if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= question.options.length) problems.push(`Question ${index + 1} has an invalid correct answer.`);
    if (!TOPICS.includes(question.topic)) problems.push(`Question ${index + 1} has a missing or invalid topic.`);
    if (!STUDY_TRACKS.includes(question.studyTrack)) problems.push(`Question ${index + 1} has a missing or invalid study track.`);
});

const markers = [...source.matchAll(/^\s*\/\/\s*Question\s+(\d+)\s*$/gm)].map((match) => Number(match[1]));
if (markers.length !== sourceQuestions.length || !markers.every((number, index) => number === index + 1)) {
    problems.push("Question markers must be sequential and match the question count.");
}

const freeQuestions = selectFreeQuestions(sourceQuestions);
if (freeQuestions.length !== 50) problems.push(`Free tier has ${freeQuestions.length} questions; expected 50.`);
Object.entries(freeQuestionPlan).forEach(([track, topics]) => Object.entries(topics).forEach(([topic, expected]) => {
    const count = freeQuestions.filter((question) => question.studyTrack === track && question.topic === topic).length;
    if (count !== expected) problems.push(`Free tier has ${count} ${track} ${topic} questions; expected ${expected}.`);
}));

if (problems.length) {
    console.error(`Question-bank validation failed:\n${problems.join("\n")}`);
    process.exitCode = 1;
} else {
    console.log(`Question-bank validation passed: ${sourceQuestions.length} questions, ${freeQuestions.length} free questions.`);
}