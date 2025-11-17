// Text Analyzer JavaScript - Mock Analysis

document.addEventListener('DOMContentLoaded', function() {
    const analyzeBtn = document.getElementById('analyze-btn');
    const analyzeAgainBtn = document.getElementById('analyze-again-btn');
    const conversationText = document.getElementById('conversation-text');
    const resultsSection = document.getElementById('results-section');

    analyzeBtn.addEventListener('click', analyzeConversation);
    analyzeAgainBtn.addEventListener('click', resetAnalyzer);

    // Add enter key support for textarea (Ctrl/Cmd + Enter to analyze)
    conversationText.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            analyzeConversation();
        }
    });
});

function analyzeConversation() {
    const conversationText = document.getElementById('conversation-text');
    const text = conversationText.value.trim();

    if (text.length === 0) {
        alert('Please paste a conversation to analyze!');
        return;
    }

    // Hide input section and show results
    document.querySelector('.input-section').style.display = 'none';
    document.getElementById('results-section').classList.remove('hidden');

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    // Perform mock analysis
    const analysis = performMockAnalysis(text);

    // Display results with animation
    setTimeout(() => displayResults(analysis), 300);
}

function performMockAnalysis(text) {
    // Analyze various factors
    const length = text.length;
    const words = text.split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

    // Count indicators
    const exclamationMarks = (text.match(/!/g) || []).length;
    const questionMarks = (text.match(/\?/g) || []).length;
    const emojis = (text.match(/[\u{1F300}-\u{1F9FF}]/gu) || []).length;
    const hearts = (text.match(/[❤️💕💖💗💓💝💞💟]/g) || []).length;

    // Check for short responses (red flag)
    const shortResponses = sentences.filter(s => s.trim().split(/\s+/).length <= 3).length;

    // Check for one-word responses
    const oneWordResponses = sentences.filter(s => s.trim().split(/\s+/).length === 1).length;

    // Calculate base score
    let score = 5; // Start at middle

    // Positive indicators
    if (exclamationMarks > 3) score += 1.5;
    if (emojis > 5) score += 1;
    if (hearts > 0) score += 2;
    if (questionMarks > 2) score += 0.5; // Shows interest
    if (words > 100) score += 1; // Long messages show engagement

    // Negative indicators
    if (shortResponses > 5) score -= 2;
    if (oneWordResponses > 3) score -= 2;
    if (emojis === 0 && length > 100) score -= 1;
    if (text.toLowerCase().includes('ok') && text.toLowerCase().includes('k')) score -= 1.5;
    if (text.toLowerCase().includes('busy')) score -= 1;
    if (text.toLowerCase().includes('maybe')) score -= 1;

    // Cap score between 1 and 10
    score = Math.max(1, Math.min(10, score));

    // Generate analysis based on score
    const analysis = {
        score: Math.round(score * 10) / 10,
        responseTime: generateResponseTimeAnalysis(score),
        enthusiasm: generateEnthusiasmAnalysis(score, exclamationMarks, emojis),
        redFlags: generateRedFlags(score, text, shortResponses, oneWordResponses),
        verdict: generateVerdict(score),
        advice: generateAdvice(score)
    };

    return analysis;
}

function generateResponseTimeAnalysis(score) {
    if (score >= 8) {
        return "Quick and consistent replies! They're making you a priority in their day. Response time suggests high interest.";
    } else if (score >= 6) {
        return "Moderate response time. They reply, but not always immediately. Shows casual interest.";
    } else if (score >= 4) {
        return "Delayed responses detected. They might be busy, or you're not their first priority right now.";
    } else {
        return "Slow or inconsistent responses. Classic sign of low investment in the conversation.";
    }
}

function generateEnthusiasmAnalysis(score, exclamations, emojis) {
    const totalEnthusiasm = exclamations + emojis;

    if (score >= 8 || totalEnthusiasm > 10) {
        return "High enthusiasm! Lots of energy, emojis, and exclamation marks. They're excited to talk to you!";
    } else if (score >= 6 || totalEnthusiasm > 5) {
        return "Moderate enthusiasm. Some effort shown, but could be more engaged.";
    } else if (score >= 4) {
        return "Low enthusiasm. Minimal effort in their responses. Feeling more obligatory than excited.";
    } else {
        return "Very low enthusiasm. Dry responses with little emotion or energy. Ouch.";
    }
}

function generateRedFlags(score, text, shortResponses, oneWordResponses) {
    const flags = [];

    if (oneWordResponses > 2) {
        flags.push("Multiple one-word responses detected (e.g., 'ok', 'cool', 'yeah')");
    }

    if (shortResponses > 5) {
        flags.push("Lots of short, minimal-effort responses");
    }

    if (text.toLowerCase().includes('busy') || text.toLowerCase().includes('swamped')) {
        flags.push("Mentions being 'busy' - possible avoidance tactic");
    }

    if (text.toLowerCase().includes('maybe') && !text.toLowerCase().includes('definitely')) {
        flags.push("Non-committal language detected ('maybe', 'we'll see')");
    }

    if (text.toLowerCase().includes('lol') && text.split('lol').length > 5) {
        flags.push("Excessive 'lol' usage - might be using it as filler");
    }

    const kCount = (text.toLowerCase().match(/\bk\b/g) || []).length;
    if (kCount > 2) {
        flags.push("The dreaded 'k' response - shows minimal engagement");
    }

    if (score >= 7) {
        flags.push("No significant red flags detected!");
    }

    if (flags.length === 0) {
        flags.push("Some concerns about engagement level");
        flags.push("Conversation lacks depth or enthusiasm");
    }

    return flags;
}

function generateVerdict(score) {
    if (score >= 9) {
        return "🎉 They're DEFINITELY into you! The interest is real and strong!";
    } else if (score >= 7.5) {
        return "💕 Strong signs they're interested! Looking good!";
    } else if (score >= 6) {
        return "😊 There's potential here! They're showing some interest.";
    } else if (score >= 4.5) {
        return "😐 Mixed signals. Could go either way...";
    } else if (score >= 3) {
        return "😬 Low interest detected. They might just be being polite.";
    } else {
        return "💔 Sorry, but they're just not that into you.";
    }
}

function generateAdvice(score) {
    if (score >= 8) {
        return "Keep doing what you're doing! The chemistry is there. Don't overthink it - just enjoy the connection and see where it goes naturally.";
    } else if (score >= 6) {
        return "There's interest, but don't put all your eggs in one basket. Continue the conversation, but also keep your options open. Try initiating plans and see how they respond.";
    } else if (score >= 4) {
        return "The energy seems one-sided. Try giving them some space and see if they initiate contact. If they don't reach out, you have your answer. You deserve someone who's excited to talk to you!";
    } else {
        return "Time to move on. Don't waste your energy on someone who isn't matching your effort. The right person will make you a priority, not an option. You deserve better!";
    }
}

function displayResults(analysis) {
    // Display score with animation
    const scoreElement = document.getElementById('interest-score');
    const scoreFill = document.getElementById('score-fill');

    animateNumber(scoreElement, 0, analysis.score, 1500);
    scoreFill.style.width = (analysis.score / 10 * 100) + '%';

    // Set score color based on value
    if (analysis.score >= 7) {
        scoreFill.style.background = 'linear-gradient(90deg, #2ed573 0%, #26de81 100%)';
        scoreElement.style.color = '#2ed573';
    } else if (analysis.score >= 5) {
        scoreFill.style.background = 'linear-gradient(90deg, #ffa502 0%, #ff7f50 100%)';
        scoreElement.style.color = '#ffa502';
    } else {
        scoreFill.style.background = 'linear-gradient(90deg, #ff4757 0%, #ff6348 100%)';
        scoreElement.style.color = '#ff4757';
    }

    // Display other results
    document.getElementById('response-time').textContent = analysis.responseTime;
    document.getElementById('enthusiasm-level').textContent = analysis.enthusiasm;

    // Display red flags
    const redFlagsList = document.getElementById('red-flags');
    redFlagsList.innerHTML = '';
    analysis.redFlags.forEach(flag => {
        const li = document.createElement('li');
        li.textContent = flag;
        redFlagsList.appendChild(li);
    });

    document.getElementById('verdict').textContent = analysis.verdict;
    document.getElementById('advice').textContent = analysis.advice;
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = current.toFixed(1);
    }, 16);
}

function resetAnalyzer() {
    // Clear the textarea
    document.getElementById('conversation-text').value = '';

    // Hide results and show input
    document.getElementById('results-section').classList.add('hidden');
    document.querySelector('.input-section').style.display = 'block';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reset score fill
    document.getElementById('score-fill').style.width = '0%';
}
