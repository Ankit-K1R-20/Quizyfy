//  QUESTIONS 
const allQuestions = [
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Rome"], answer: 2 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
  { question: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2 },
  { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"], answer: 2 },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
  { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
  { question: "Which country is the largest by area?", options: ["China", "USA", "Canada", "Russia"], answer: 3 },
  { question: "What is the chemical symbol for water?", options: ["WA", "H2O", "HO", "OW"], answer: 1 },
  { question: "Who wrote Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 1 },
  { question: "Which is the fastest land animal?", options: ["Lion", "Horse", "Cheetah", "Leopard"], answer: 2 },
  { question: "What is the capital of Japan?", options: ["Beijing", "Seoul", "Bangkok", "Tokyo"], answer: 3 },
  { question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: 2 },
  { question: "How many bones are in the adult human body?", options: ["196", "206", "216", "226"], answer: 1 },
  { question: "Which country hosted the 2016 Summer Olympics?", options: ["China", "UK", "Brazil", "Australia"], answer: 2 },
  { question: "What is the longest river in the world?", options: ["Amazon", "Yangtze", "Mississippi", "Nile"], answer: 3 },
  { question: "Who was the first man to walk on the Moon?", options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Alan Shepard"], answer: 2 },
  { question: "What is the smallest country in the world?", options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"], answer: 2 },
  { question: "Which element has the symbol 'O'?", options: ["Gold", "Osmium", "Oxygen", "Oganesson"], answer: 2 },
  { question: "How many players are on a football team?", options: ["9", "10", "11", "12"], answer: 2 },
  { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Brisbane", "Canberra"], answer: 3 },
  { question: "Who invented the telephone?", options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Albert Einstein"], answer: 1 },
  { question: "Which is the largest planet in our solar system?", options: ["Saturn", "Neptune", "Jupiter", "Uranus"], answer: 2 },
  { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: 2 },
  { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "South Korea", "Thailand"], answer: 1 },
  { question: "How many letters are in the English alphabet?", options: ["24", "25", "26", "27"], answer: 2 },
  { question: "What is the capital of Germany?", options: ["Munich", "Hamburg", "Frankfurt", "Berlin"], answer: 3 },
  { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
  { question: "Who discovered gravity?", options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Charles Darwin"], answer: 1 },
  { question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], answer: 2 },
  { question: "Which animal is known as the King of the Jungle?", options: ["Tiger", "Elephant", "Lion", "Cheetah"], answer: 2 },
  { question: "How many days are in a leap year?", options: ["363", "364", "365", "366"], answer: 3 },
  { question: "What is the tallest mountain in the world?", options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], answer: 2 },
  { question: "Which country invented pizza?", options: ["France", "Spain", "Greece", "Italy"], answer: 3 },
  { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Montreal", "Ottawa"], answer: 3 },
  { question: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], answer: 1 },
  { question: "Who wrote Harry Potter?", options: ["Roald Dahl", "J.R.R. Tolkien", "J.K. Rowling", "C.S. Lewis"], answer: 2 },
  { question: "What is the largest continent?", options: ["Africa", "North America", "Asia", "Europe"], answer: 2 },
  { question: "Which instrument has black and white keys?", options: ["Guitar", "Violin", "Piano", "Flute"], answer: 2 },
  { question: "How many hours are in a day?", options: ["12", "20", "24", "48"], answer: 2 },
  { question: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Salvador", "Brasília"], answer: 3 },
  { question: "Which bird is the symbol of peace?", options: ["Eagle", "Sparrow", "Dove", "Pigeon"], answer: 2 },
  { question: "What is the boiling point of water?", options: ["90°C", "95°C", "100°C", "105°C"], answer: 2 },
  { question: "Who invented the light bulb?", options: ["Nikola Tesla", "Alexander Graham Bell", "Thomas Edison", "James Watt"], answer: 2 },
  { question: "Which country has the most population?", options: ["USA", "India", "China", "Indonesia"], answer: 1 },
  { question: "What is the national animal of Australia?", options: ["Koala", "Kangaroo", "Emu", "Platypus"], answer: 1 },
  { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1 },
  { question: "Which country is the Eiffel Tower located in?", options: ["Italy", "Spain", "Germany", "France"], answer: 3 },
  { question: "What is the largest desert in the world?", options: ["Sahara", "Arabian", "Gobi", "Antarctic"], answer: 3 },
  { question: "Who was the first President of the United States?", options: ["Abraham Lincoln", "Thomas Jefferson", "John Adams", "George Washington"], answer: 3 },
  { question: "Which is the smallest planet in our solar system?", options: ["Mars", "Venus", "Mercury", "Pluto"], answer: 2 },
  { question: "What language is spoken in Brazil?", options: ["Spanish", "Portuguese", "French", "English"], answer: 1 },
  { question: "Which organ pumps blood in the human body?", options: ["Liver", "Lungs", "Kidney", "Heart"], answer: 3 },
  { question: "What is the capital of China?", options: ["Shanghai", "Beijing", "Guangzhou", "Shenzhen"], answer: 1 },
  { question: "How many strings does a standard guitar have?", options: ["4", "5", "6", "7"], answer: 2 },
  { question: "Which country is the Great Wall located in?", options: ["Japan", "India", "Mongolia", "China"], answer: 3 },
  { question: "What is the fastest bird in the world?", options: ["Eagle", "Albatross", "Peregrine Falcon", "Swift"], answer: 2 },
  { question: "Who invented the internet?", options: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Elon Musk"], answer: 2 },
  { question: "Which country has the most natural lakes?", options: ["USA", "Russia", "Finland", "Canada"], answer: 3 },
  { question: "What is the capital of India?", options: ["Mumbai", "Kolkata", "New Delhi", "Chennai"], answer: 2 },
  { question: "How many minutes are in an hour?", options: ["30", "45", "60", "90"], answer: 2 },
  { question: "Which planet has rings around it?", options: ["Jupiter", "Uranus", "Saturn", "Neptune"], answer: 2 },
  { question: "What is the national flower of Japan?", options: ["Rose", "Lotus", "Cherry Blossom", "Tulip"], answer: 2 },
  { question: "Who painted the Sistine Chapel?", options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"], answer: 2 },
  { question: "Which is the longest bone in the human body?", options: ["Spine", "Humerus", "Femur", "Tibia"], answer: 2 },
  { question: "What is the capital of Russia?", options: ["St. Petersburg", "Moscow", "Novosibirsk", "Kazan"], answer: 1 },
  { question: "How many teeth does an adult human have?", options: ["28", "30", "32", "34"], answer: 2 },
  { question: "Which country invented tea?", options: ["India", "Japan", "China", "England"], answer: 2 },
  { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Ag", "Au"], answer: 3 },
  { question: "Which is the tallest animal in the world?", options: ["Elephant", "Giraffe", "Camel", "Horse"], answer: 1 },
  { question: "What is the capital of South Africa?", options: ["Cape Town", "Johannesburg", "Pretoria", "Durban"], answer: 2 },
  { question: "Who discovered penicillin?", options: ["Marie Curie", "Louis Pasteur", "Alexander Fleming", "Joseph Lister"], answer: 2 },
  { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], answer: 1 },
  { question: "Which country is known for the Taj Mahal?", options: ["Pakistan", "Bangladesh", "India", "Nepal"], answer: 2 },
  { question: "What is the largest mammal in the world?", options: ["Elephant", "Giraffe", "Blue Whale", "Hippo"], answer: 2 },
  { question: "Which country won the first FIFA World Cup?", options: ["Brazil", "Argentina", "Italy", "Uruguay"], answer: 3 },
  { question: "What is the capital of Egypt?", options: ["Alexandria", "Luxor", "Cairo", "Giza"], answer: 2 },
  { question: "Which gas makes up most of Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: 2 },
  { question: "Who wrote the theory of relativity?", options: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"], answer: 1 },
  { question: "What is the capital of Italy?", options: ["Milan", "Venice", "Naples", "Rome"], answer: 3 },
  { question: "Which fruit is known as the king of fruits?", options: ["Mango", "Durian", "Jackfruit", "Pineapple"], answer: 0 },
  { question: "How many colors are in a rainbow?", options: ["5", "6", "7", "8"], answer: 2 },
  { question: "Which country is the Amazon rainforest mostly in?", options: ["Colombia", "Peru", "Venezuela", "Brazil"], answer: 3 },
  { question: "What is the smallest continent?", options: ["Europe", "Antarctica", "Australia", "South America"], answer: 2 },
  { question: "Who invented the airplane?", options: ["Henry Ford", "Nikola Tesla", "Wright Brothers", "Charles Lindbergh"], answer: 2 },
  { question: "What is the capital of Spain?", options: ["Barcelona", "Seville", "Valencia", "Madrid"], answer: 3 },
  { question: "Which is the most spoken language in the world?", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], answer: 2 },
  { question: "What is the freezing point of water?", options: ["-10°C", "-5°C", "0°C", "5°C"], answer: 2 },
  { question: "Which country is known as the Land of Pyramids?", options: ["Iraq", "Iran", "Sudan", "Egypt"], answer: 3 },
  { question: "How many seconds are in a minute?", options: ["30", "45", "60", "100"], answer: 2 },
  { question: "Which animal has the longest lifespan?", options: ["Elephant", "Tortoise", "Whale", "Parrot"], answer: 1 },
  { question: "What is the capital of Mexico?", options: ["Guadalajara", "Monterrey", "Mexico City", "Cancún"], answer: 2 },
  { question: "Who was the first woman to win a Nobel Prize?", options: ["Mother Teresa", "Marie Curie", "Rosalind Franklin", "Ada Lovelace"], answer: 1 },
  { question: "Which is the most populated city in the world?", options: ["Mumbai", "Beijing", "Shanghai", "Tokyo"], answer: 3 },
  { question: "What is the capital of the United Kingdom?", options: ["Manchester", "Edinburgh", "Birmingham", "London"], answer: 3 },
  { question: "Which planet is known as the Blue Planet?", options: ["Neptune", "Uranus", "Earth", "Venus"], answer: 2 },
  { question: "How many zeros are in one million?", options: ["4", "5", "6", "7"], answer: 2 },
  { question: "Which country is the birthplace of the Olympics?", options: ["Italy", "Rome", "Greece", "Turkey"], answer: 2 },
  { question: "What is the national sport of Canada?", options: ["Basketball", "Baseball", "Ice Hockey", "Football"], answer: 2 },
  { question: "Which sea creature has three hearts?", options: ["Shark", "Dolphin", "Octopus", "Whale"], answer: 2 },
  { question: "What is the capital of Argentina?", options: ["Montevideo", "Santiago", "Lima", "Buenos Aires"], answer: 3 }
]

// Pick 10 random questions
let questions = shuffle(allQuestions).slice(0, 10)
//  SHUFFLE 
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

//  VARIABLES 
let currentQuestion = 0
let score = 0
let timerInterval
let timeLeft = 20

//  GET ELEMENTS 
const startScreen = document.getElementById('start-screen')
const quizScreen = document.getElementById('quiz-screen')
const resultScreen = document.getElementById('result-screen')
const startBtn = document.getElementById('start-btn')
const nextBtn = document.getElementById('next-btn')
const restartBtn = document.getElementById('restart-btn')
const questionText = document.getElementById('question-text')
const questionNumber = document.getElementById('question-number')
const optionsContainer = document.getElementById('options-container')
const feedback = document.getElementById('feedback')
const timerDisplay = document.getElementById('timer')
const scoreText = document.getElementById('score-text')

// START QUIZ 
startBtn.addEventListener('click', function() {
  shuffle(questions)
  startScreen.classList.add('hidden')
  quizScreen.classList.remove('hidden')
  loadQuestion()
})

// LOAD QUESTION 
function loadQuestion() {
  const q = questions[currentQuestion]
  questionNumber.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + questions.length
  questionText.textContent = q.question
  optionsContainer.innerHTML = ''
  feedback.textContent = ''
  feedback.className = ''
  nextBtn.classList.add('hidden')

  let options = q.options.map(function(text, index) {
    return { text: text, isCorrect: index === q.answer }
  })
  shuffle(options)

  options.forEach(function(option, i) {
    const btn = document.createElement('button')
    btn.textContent = option.text
    btn.dataset.correct = option.isCorrect
    btn.addEventListener('click', function() {
      checkAnswer(i, option.isCorrect)
    })
    optionsContainer.appendChild(btn)
  })

  startTimer()
}
//  TIMER 
function startTimer() {
  timeLeft = 20
  timerDisplay.textContent = timeLeft
  timerDisplay.className = ''

  timerInterval = setInterval(function() {
    timeLeft--
    timerDisplay.textContent = timeLeft

    if (timeLeft <= 10) {
      timerDisplay.classList.add('warning')
    }

    if (timeLeft <= 5) {
      timerDisplay.classList.add('blink')
    }

    if (timeLeft === 0) {
      clearInterval(timerInterval)
      timerDisplay.className = ''
      feedback.textContent = "⏱ Time's up!"
      feedback.className = 'wrong'
      disableOptions()
      nextBtn.classList.remove('hidden')
    }
  }, 1000)
}

//  CHECK ANSWER
function checkAnswer(selected, isCorrect) {
  clearInterval(timerInterval)
  disableOptions()

  const buttons = optionsContainer.querySelectorAll('button')

  if (isCorrect) {
    score++
    buttons[selected].classList.add('correct')
    feedback.textContent = '✓ Correct!'
    feedback.className = 'correct'
  } else {
    buttons[selected].classList.add('wrong')
    feedback.textContent = '✗ Wrong!'
    feedback.className = 'wrong'

    // highlight the correct button
    buttons.forEach(function(btn) {
      if (btn.dataset.correct === 'true') {
        btn.classList.add('correct')
      }
    })
  }

  nextBtn.classList.remove('hidden')
}
//  DISABLE OPTIONS 
function disableOptions() {
  const buttons = optionsContainer.querySelectorAll('button')
  buttons.forEach(function(btn) {
    btn.disabled = true
  })
}

// NEXT QUESTION 
nextBtn.addEventListener('click', function() {
  currentQuestion++
  if (currentQuestion < questions.length) {
    loadQuestion()
  } else {
    showResult()
  }
})

// SHOW RESULT 
function showResult() {
  quizScreen.classList.add('hidden')
  resultScreen.classList.remove('hidden')

  const percentage = (score / questions.length) * 100

  let remark = ''

  if (percentage === 100) {
    remark = '🏆 Perfect Score! You are a genius!'
  } else if (percentage >= 80) {
    remark = '🌟 Outstanding! Almost perfect!'
  } else if (percentage >= 60) {
    remark = '👍 Good job! Keep practicing!'
  } else if (percentage >= 40) {
    remark = '📖 Not bad! But you can do better!'
  } else {
    remark = '💪 Keep studying! You will get there!'
  }

  scoreText.innerHTML = 'You got <strong>' + score + '</strong> out of <strong>' + questions.length + '</strong><br><br>' + remark
}

//  RESTART
restartBtn.addEventListener('click', function() {
  currentQuestion = 0
  score = 0
  shuffle(questions)
  resultScreen.classList.add('hidden')
  startScreen.classList.remove('hidden')
})