import cliProgress from "cli-progress";

export const progressBar = new cliProgress.SingleBar({
    format: "{msg} [{bar}] {percentage}%",
    barCompleteChar: "#",
    barIncompleteChar: ".",
    hideCursor: true,
});
