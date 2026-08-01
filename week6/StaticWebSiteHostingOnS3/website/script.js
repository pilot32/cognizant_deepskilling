const statusLine = document.createElement("div");
statusLine.textContent = "Static site ready for S3 hosting";
statusLine.style.position = "fixed";
statusLine.style.right = "16px";
statusLine.style.bottom = "16px";
statusLine.style.padding = "10px 14px";
statusLine.style.borderRadius = "999px";
statusLine.style.background = "rgba(93, 228, 199, 0.12)";
statusLine.style.border = "1px solid rgba(93, 228, 199, 0.35)";
statusLine.style.color = "#d9fff7";
statusLine.style.font = "12px Courier New, monospace";
statusLine.style.letterSpacing = "0.08em";
statusLine.style.textTransform = "uppercase";
statusLine.style.zIndex = "10";
document.body.appendChild(statusLine);

window.setTimeout(() => {
  statusLine.textContent = "Bucket endpoint will serve this page directly";
}, 1800);
