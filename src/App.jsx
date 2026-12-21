
import { useState, useEffect } from 'react'
import './App.css'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import jsPDF from 'jspdf'
const emails = [
  {
    sender: 'unknown@example.test',
    subject: 'Urgent: Verify your account',
    message: 'This is a training example. An unknown sender asks you to verify account details immediately.',
    answer: 'Phishing',
    reason: 'Unknown sender and urgent request for account details are warning signs.'
  },
  {
    sender: 'library@example.edu',
    subject: 'Your library book is due',
    message: 'This is a sample reminder from your college library about returning a borrowed book.',
    answer: 'Safe',
    reason: 'This is a normal informational reminder in our training scenario.'
  },
  {
    sender: 'security-alert@example.test',
    subject: 'You have won a prize!',
    message: 'This sample message claims you have won a prize and asks you to share personal information.',
    answer: 'Phishing',
    reason: 'Unexpected prizes and requests for personal information are warning signs.'
  }
]

const securityQuestions = [
  {
    question: 'Do you use strong and unique passwords?',
    tip: 'Use long, unique passwords for different accounts.'
  },
  {
    question: 'Do you enable two-factor authentication?',
    tip: 'Enable an additional verification step wherever available.'
  },
  {
    question: 'Do you regularly update your software?',
    tip: 'Install updates to receive security fixes.'
  },
  {
    question: 'Do you check links before clicking them?',
    tip: 'Check the sender and destination before opening links.'
  },
  {
    question: 'Do you avoid using public Wi-Fi for sensitive activities?',
    tip: 'Use a trusted connection for sensitive accounts.'
  }
]
const quizQuestions = [
  {
    question: 'What does CIA stand for in cybersecurity?',
    options: [
      'Central Intelligence Agency',
      'Confidentiality, Integrity, Availability',
      'Computer Internet Access',
      'Cyber Information Application'
    ],
    answer: 1
  },
  {
    question: 'What is phishing?',
    options: [
      'A computer update',
      'A type of printer',
      'A fraudulent attempt to steal information',
      'A backup system'
    ],
    answer: 2
  },
  {
    question: 'Which password is more secure?',
    options: [
      '123456',
      'password',
      'tushar123',
      'R8#mP2!xQ9@k'
    ],
    answer: 3
  },
  {
    question: 'What does 2FA mean?',
    options: [
      'Two Factor Authentication',
      'Two File Access',
      'Two Fast Applications',
      'Two Firewall Accounts'
    ],
    answer: 0
  },
  {
    question: 'Which is an example of malware?',
    options: [
      'Microsoft Word',
      'Computer virus',
      'Google Chrome',
      'Calculator'
    ],
    answer: 1
  },
  {
    question: 'What is a firewall used for?',
    options: [
      'Editing photos',
      'Playing games',
      'Monitoring and filtering network traffic',
      'Creating documents'
    ],
    answer: 2
  },
  {
    question: 'What should you do with a suspicious email?',
    options: [
      'Click every link',
      'Share your password',
      'Forward it to everyone',
      'Avoid links and report it'
    ],
    answer: 3
  },
  {
    question: 'What is encryption?',
    options: [
      'Converting data into a protected coded form',
      'Deleting files',
      'Installing software',
      'Formatting a computer'
    ],
    answer: 0
  },
  {
    question: 'Which connection is generally safer for sensitive activities?',
    options: [
      'Unknown public Wi-Fi',
      'Trusted secured network',
      'Unknown hotspot',
      'Open network'
    ],
    answer: 1
  },
  {
    question: 'What is ransomware?',
    options: [
      'An antivirus tool',
      'A search engine',
      'Malware that locks or encrypts data for extortion',
      'A computer game'
    ],
    answer: 2
  }
]


function App() {
  const [page, setPage] = useState('Dashboard')
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

const [answers, setAnswers] = useState({})
const [healthResult, setHealthResult] = useState(null)

const [quizIndex, setQuizIndex] = useState(0)
const [quizAnswers, setQuizAnswers] = useState({})
const [quizFinished, setQuizFinished] = useState(false)
const [chatInput, setChatInput] = useState('')
const [chatMessages, setChatMessages] = useState([
  {
    sender: 'bot',
    text: 'Hello! I am your Cybersecurity Assistant. Ask me a security question.'
  }
])
const [totalActivities, setTotalActivities] = useState(
  Number(localStorage.getItem('totalActivities') || 0)
)

const [lastQuizScore, setLastQuizScore] = useState(
  Number(localStorage.getItem('lastQuizScore') || 0)
)
const quizChartData = [
  {
    name: 'Latest Quiz',
    score: lastQuizScore
  }
];

const [phishingCompleted, setPhishingCompleted] = useState(
  Number(localStorage.getItem('phishingCompleted') || 0)
)
const phishingChartData = [
  {
    name: 'Phishing Training',
    completed: phishingCompleted
  }
]
const [healthScore, setHealthScore] = useState(
  Number(localStorage.getItem('healthScore') || 0)
)
const healthChartData = [
  {
    name: 'Security Health',
    score: healthScore
  }
]
useEffect(() => {
  localStorage.setItem('totalActivities', totalActivities)
  localStorage.setItem('lastQuizScore', lastQuizScore)
  localStorage.setItem('phishingCompleted', phishingCompleted)
  localStorage.setItem('healthScore', healthScore)
}, [totalActivities, lastQuizScore, phishingCompleted, healthScore])
  const email = emails[index]
  const downloadReport = () => {
  const doc = new jsPDF()

  doc.setFontSize(20)
  doc.text('Cybersecurity Performance Report', 20, 20)

  doc.setFontSize(12)
  doc.text(`Latest Quiz Score: ${lastQuizScore}%`, 20, 40)
  doc.text(`Completed Activities: ${totalActivities}`, 20, 50)
  doc.text(`Phishing Questions Completed: ${phishingCompleted}`, 20, 60)
  doc.text(`Security Health Score: ${healthScore}%`, 20, 70)

  doc.save('Cybersecurity-Report.pdf')
}
function sendMessage() {
  if (chatInput.trim() === '') return

  const message = chatInput.toLowerCase()

  let reply = 'Please ask me about passwords, phishing, malware, or online safety.'

  if (message.includes('phishing')) {
    reply = 'Phishing is a fake message designed to steal personal information. Always check the sender and links.'
  } else if (message.includes('password')) {
    reply = 'Use long, unique passwords and enable two-factor authentication.'
  } else if (message.includes('malware')) {
    reply = 'Malware is harmful software that can damage devices or access information.'
  } else if (message.includes('ransomware')) {
    reply = 'Ransomware is malware that locks or encrypts data and demands payment.'
  } else if (message.includes('firewall')) {
    reply = 'A firewall monitors and filters network traffic to help protect your device.'
  }

  setChatMessages([
    ...chatMessages,
    { sender: 'user', text: chatInput },
    { sender: 'bot', text: reply }
  ])

  setChatInput('')
}
function calculateHealth() {
  const total = securityQuestions.length
  const yesCount = securityQuestions.filter(
    (_, i) => answers[i] === 'Yes'
  ).length

  const percentage = Math.round((yesCount / total) * 100)
setHealthScore(percentage)
  setHealthResult({
    score: percentage,
    yesCount: yesCount
  })
}

  function submitAnswer() {
    if (!choice) return

    if (choice === email.answer) {
      setScore(score + 1)
    }

    setSubmitted(true)
  }

  function nextEmail() {
    setIndex((index + 1) % emails.length)
    setChoice('')
    setSubmitted(false)
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>🛡 CyberSafe</h2>
        <p className="menu-title">MAIN MENU</p>

        <a onClick={() => setPage('Dashboard')}>📊 Dashboard</a>
        <a onClick={() => setPage('Phishing Simulator')}>🎣 Phishing Simulator</a>
        <a onClick={() => {
  setPage('Security Health')
  setHealthResult(null)
}}>
  🔐 Security Health
</a>
        <a onClick={() => {
  setPage('Knowledge Quiz')
  setQuizIndex(0)
  setQuizAnswers({})
  setQuizFinished(false)
}}>
  📝 Knowledge Quiz
</a>
        <a onClick={() => setPage('AI Security Bot')}>
  🤖 AI Security Bot
</a>
        <a onClick={() => setPage('Reports')}>📊 Reports</a>

        <div className="sidebar-bottom">
          <a>⚙ Settings</a>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <h2>{page}</h2>
          <span>👤 Student</span>
        </header>

        {page === 'Dashboard' ? (

          <>
            <section className="welcome">
              <h1>Welcome to CyberSafe! 👋</h1>
              <p>Monitor your cybersecurity awareness and learning progress.</p>
            </section>

            <section className="stats">
              <div className="card">
                <h3>Security Score</h3>
                <h1>85%</h1>
                <p>Your awareness level</p>
              </div>

              <div className="card">
                <h3>Training Completed</h3>
                <h1>8</h1>
                <p>Learning modules</p>
              </div>

              <div className="card">
                <h3>Quiz Score</h3>
                <h1>90%</h1>
                <p>Knowledge assessment</p>
              </div>

              <div className="card">
                <h3>Threats Identified</h3>
                <h1>12</h1>
                <p>Educational simulations</p>
              </div>
              <div className="stat-card">
  <h3>Latest Quiz Score</h3>
  <h2>{lastQuizScore}%</h2>
</div>

<div className="stat-card">
  <h3>Completed Activities</h3>
  <h2>{totalActivities}</h2>
</div>
<div className="stat-card">
  <h3>Phishing Questions Completed</h3>
  <h2>{phishingCompleted}</h2>
</div>
<div className="stat-card">
  <h3>Security Health Score</h3>
  <h2>{healthScore}%</h2>
</div>
            </section>

            <section className="activity">
              <h2>Recent Activities</h2>
              <div className="activity-item">
                <span>✅ Cybersecurity Basics</span>
                <span>Completed</span>
              </div>
              <div className="activity-item">
                <span>🎣 Phishing Awareness</span>
                <span>Completed</span>
              </div>
              <div className="activity-item">
                <span>📝 Security Knowledge Quiz</span>
                <span>Completed</span>
              </div>
            </section>
          </>

        ) : page === 'Phishing Simulator' ? (

          <section className="simulator">
            <h1>🎣 Phishing Awareness Training</h1>

            <p>
              Read the sample email and identify whether
              it is Safe or Phishing.
            </p>

            <div className="email-box">
              <h3>Sample Email {index + 1} of {emails.length}</h3>

              <p><b>From:</b> {email.sender}</p>
              <p><b>Subject:</b> {email.subject}</p>

              <div className="email-message">
                {email.message}
              </div>
            </div>

            <h3>What is your decision?</h3>

            <div className="answer-options">
              <button
                onClick={() => setChoice('Safe')}
                className={choice === 'Safe' ? 'selected' : ''}
                disabled={submitted}
              >
                ✅ Safe
              </button>

              <button
                onClick={() => setChoice('Phishing')}
                className={choice === 'Phishing' ? 'selected' : ''}
                disabled={submitted}
              >
                🚨 Phishing
              </button>
            </div>

            {!submitted ? (
              <button
                className="submit-btn"
                onClick={submitAnswer}
                disabled={!choice}
              >
                Submit Answer
              </button>
            ) : (
              <div className="feedback">
                <h3>
                  {choice === email.answer
                    ? '✅ Correct Answer!'
                    : '❌ Incorrect Answer'}
                </h3>

                <p><b>Correct answer:</b> {email.answer}</p>
                <p>{email.reason}</p>

                <button className="submit-btn" onClick={nextEmail}>
                  Next Email →
                </button>
              </div>
            )}

            <p className="score">
              Your Correct Answers: {score}
            </p>
          </section>

) : page === 'Security Health' ? (

  <section className="simulator">
    <h1>🔐 Security Health Assessment</h1>

    <p>Answer these questions to check your security habits.</p>

    {securityQuestions.map((item, i) => (
      <div className="health-question" key={i}>
        <h3>{i + 1}. {item.question}</h3>

        <div className="answer-options">
          <button
            className={answers[i] === 'Yes' ? 'selected' : ''}
            disabled={healthResult !== null}
            onClick={() => setAnswers({
              ...answers,
              [i]: 'Yes'
            })}
          >
            Yes
          </button>

          <button
            className={answers[i] === 'No' ? 'selected' : ''}
            disabled={healthResult !== null}
            onClick={() => setAnswers({
              ...answers,
              [i]: 'No'
            })}
          >
            No
          </button>
        </div>

        {healthResult !== null && answers[i] !== 'Yes' && (
          <p className="health-tip">💡 {item.tip}</p>
        )}
      </div>
    ))}

    {healthResult === null ? (
      <button
        className="submit-btn"
        disabled={Object.keys(answers).length !== securityQuestions.length}
        onClick={calculateHealth}
      >
        Calculate Security Score
      </button>
    ) : (
      <div className="feedback">
        <h2>Your Security Health Score</h2>
        <h1>{healthResult.score}%</h1>
        <p>{healthResult.yesCount} out of 5 positive security habits.</p>

        <button
          className="submit-btn"
          onClick={() => {
            setAnswers({})
            setHealthResult(null)
          }}
        >
          Retake Assessment
        </button>
      </div>
    )}
  </section>

       
  ) : page === 'Knowledge Quiz' ? (

  <section className="simulator">
    <h1>📝 Cybersecurity Knowledge Quiz</h1>

    {!quizFinished ? (
      <>
        <p>
          Question {quizIndex + 1} of {quizQuestions.length}
        </p>

        <div className="email-box">
          <h3>{quizQuestions[quizIndex].question}</h3>

          {quizQuestions[quizIndex].options.map((option, i) => (
            <button
              key={i}
              className={
                quizAnswers[quizIndex] === i ? 'selected quiz-option' : 'quiz-option'
              }
              onClick={() => setQuizAnswers({
                ...quizAnswers,
                [quizIndex]: i
              })}
            >
              {String.fromCharCode(65 + i)}. {option}
            </button>
          ))}
        </div>

        <button
          className="submit-btn"
          disabled={quizAnswers[quizIndex] === undefined}
          onClick={() => {
            if (quizIndex < quizQuestions.length - 1) {
              setQuizIndex(quizIndex + 1)
          }else {
  const correctAnswers = quizQuestions.filter(
    (q, i) => quizAnswers[i] === q.answer
  ).length

  const percentage = Math.round(
    (correctAnswers / quizQuestions.length) * 100
  )

  setLastQuizScore(percentage)
  setTotalActivities(prev => prev + 1)
  setQuizFinished(true)
}
          }}
        >
          {quizIndex === quizQuestions.length - 1
            ? 'Finish Quiz'
            : 'Next Question →'}
        </button>
      </>
    ) : (
      <div className="feedback">
        <h2>🎉 Quiz Completed!</h2>

        <h1>
          {quizQuestions.filter(
            (q, i) => quizAnswers[i] === q.answer
          ).length} / {quizQuestions.length}
        </h1>

        <p>
          Your percentage: {
            Math.round(
              quizQuestions.filter(
                (q, i) => quizAnswers[i] === q.answer
              ).length / quizQuestions.length * 100
            )
          }%
        </p>

        <button
          className="submit-btn"
          onClick={() => {
            setQuizIndex(0)
            setQuizAnswers({})
            setQuizFinished(false)
          }}
        >
          Retake Quiz
        </button>
      </div>
    )}
  </section>
) : page === 'AI Security Bot' ? (
  <section className="simulator">
    <h1>🤖 AI Cybersecurity Assistant</h1>

    <div className="email-box">
      {chatMessages.map((msg, index) => (
        <p key={index}>
          <strong>{msg.sender === 'bot' ? 'Assistant' : 'You'}:</strong>
          {' '}{msg.text}
        </p>
      ))}
    </div>

    <input
      type="text"
      placeholder="Ask a cybersecurity question..."
      value={chatInput}
      onChange={(e) => setChatInput(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') sendMessage()
      }}
    />

    <button className="submit-btn" onClick={sendMessage}>
      Send Message
    </button>
  </section>
):null
 }
{page === 'Reports' ? (
        <section className="card">
          <h3>📊 Cybersecurity Awareness Report</h3>
          <button
  onClick={downloadReport}
  style={{
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: '10px 18px',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    marginBottom: '16px'
  }}
>
  Download PDF Report
</button>
  
          <p><strong>Quiz Status:</strong> {quizFinished ? 'Completed' : 'Pending'}</p>
          <p><strong>System Security:</strong> Active & Protected</p>
          <p><strong>Phishing Risk Level:</strong> Low</p>
          <div className="chart-container">
  <h2>Quiz Performance</h2>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={quizChartData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis domain={[0, 100]} />
      <Tooltip />
      <Bar dataKey="score" fill="#2563EB" />
    </BarChart>
  </ResponsiveContainer>
</div>
<div className="chart-container">
  <h2>Phishing Training Progress</h2>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={phishingChartData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Bar dataKey="completed" fill="#10B981" />
    </BarChart>
  </ResponsiveContainer>
</div>
<div className="chart-container">
  <h2>Security Health Assessment</h2>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={healthChartData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis domain={[0, 100]} />
      <Tooltip />
      <Bar dataKey="score" fill="#8B5CF6" />
    </BarChart>
  </ResponsiveContainer>
</div>
        </section>
      ) : null}
      </main>
    </div>
  )
}

export default App
