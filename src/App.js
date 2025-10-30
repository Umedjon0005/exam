import { AlertCircle, BookOpen, CheckCircle, Clock, User, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildMockApiPayload, getResultsFromMockApi, postResultBeacon, postResultToMockApi } from './api';

const EXAM_QUESTIONS = {
  'data-science': {
    easy: [
      { q: 'What does CSV stand for?', opts: ['Comma Separated Values', 'Cell Structured Values', 'Column Separated Variables', 'Comma System Values'], correct: 0, time: 30 },
      { q: 'Which library is commonly used for data manipulation in Python?', opts: ['NumPy', 'Pandas', 'TensorFlow', 'Matplotlib'], correct: 1, time: 35 },
      { q: 'What is the main purpose of data visualization?', opts: ['Clean the data', 'Present insights visually', 'Store data faster', 'Process calculations'], correct: 1, time: 30 },
      { q: 'Which chart type is best for showing trends over time?', opts: ['Pie chart', 'Line chart', 'Histogram', 'Bar chart'], correct: 1, time: 35 },
      { q: 'What does SQL stand for?', opts: ['Structured Query Language', 'Standard Question Language', 'Simple Query List', 'System Query Language'], correct: 0, time: 30 },
      { q: 'Which measure represents the middle value in a dataset?', opts: ['Mean', 'Median', 'Average', 'Mid-point'], correct: 1, time: 35 },
      { q: 'What is the purpose of data cleaning?', opts: ['Make data look nice', 'Remove errors and inconsistencies', 'Sort the data', 'Reduce file size'], correct: 1, time: 40 },
      { q: 'Which Python library is used for numerical computing?', opts: ['Pandas', 'NumPy', 'SciPy', 'Math'], correct: 1, time: 35 },
      { q: 'What is a DataFrame in Pandas?', opts: ['A data chart', '2D labeled data structure', 'A type of array', 'A list of lists'], correct: 1, time: 35 },
      { q: 'Which of these is a supervised learning task?', opts: ['Clustering data', 'Classification', 'Data grouping', 'Pattern finding'], correct: 1, time: 40 },
      { q: 'What does API stand for?', opts: ['Application Programming Interface', 'Automatic Program Interface', 'Applied Programming Integration', 'Application Process Interface'], correct: 0, time: 30 },
      { q: 'What is the purpose of exploratory data analysis (EDA)?', opts: ['Export data', 'Understand data patterns', 'Edit data values', 'Execute data operations'], correct: 1, time: 35 },
      { q: 'Which file format is commonly used for structured data?', opts: ['.xlsx', '.csv', '.json', '.txt'], correct: 1, time: 30 },
      { q: 'What is overfitting in machine learning?', opts: ['Model trains too slowly', 'Model memorizes training data', 'Model has perfect accuracy', 'Model fits the data well'], correct: 1, time: 40 },
      { q: 'What does ETL stand for in data processing?', opts: ['Extract, Transform, Load', 'Export, Transfer, Load', 'Extract, Transfer, Link', 'Edit, Transform, List'], correct: 0, time: 35 }
    ],
    medium: [
      { q: 'What is the time complexity of binary search?', opts: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct: 1, time: 40 },
      { q: 'Which algorithm is used for dimensionality reduction?', opts: ['K-means', 'PCA', 'Linear Regression', 'Decision Tree'], correct: 1, time: 40 },
      { q: 'What is the purpose of cross-validation?', opts: ['Clean data', 'Assess model performance', 'Store data', 'Visualize data'], correct: 1, time: 45 },
      { q: 'Which metric is used for imbalanced classification?', opts: ['Accuracy only', 'F1-score', 'R-squared', 'MSE'], correct: 1, time: 40 },
      { q: 'What is the difference between bagging and boosting?', opts: ['No difference', 'Bagging is parallel, boosting is sequential', 'Bagging is faster', 'Boosting uses less memory'], correct: 1, time: 45 },
      { q: 'What is regularization in machine learning?', opts: ['Adding complexity', 'Preventing overfitting', 'Increasing training time', 'Deleting features'], correct: 1, time: 40 },
      { q: 'Which technique handles missing data by prediction?', opts: ['Deletion', 'Imputation', 'Ignoring', 'Duplication'], correct: 1, time: 40 },
      { q: 'What is the curse of dimensionality?', opts: ['Too few features', 'Too many features causing sparsity', 'Perfect dataset', 'No correlation'], correct: 1, time: 45 },
      { q: 'Which algorithm is best for time series forecasting?', opts: ['K-means', 'ARIMA', 'K-NN', 'Naive Bayes'], correct: 1, time: 40 },
      { q: 'What does AUC-ROC measure?', opts: ['Model speed', 'Classification performance', 'Data size', 'Training time'], correct: 1, time: 40 },
      { q: 'What is feature engineering?', opts: ['Deleting features', 'Creating new relevant features', 'Encrypting features', 'Ignoring features'], correct: 1, time: 40 },
      { q: 'Which sampling technique maintains class distribution?', opts: ['Simple random', 'Stratified', 'Systematic', 'Cluster'], correct: 1, time: 45 },
      { q: 'What is gradient descent used for?', opts: ['Data cleaning', 'Optimization', 'Data visualization', 'Data storage'], correct: 1, time: 40 },
      { q: 'What is ensemble learning?', opts: ['Using one model', 'Combining multiple models', 'Deleting models', 'Ignoring models'], correct: 1, time: 40 },
      { q: 'What is the purpose of normalization?', opts: ['Increase values', 'Scale features to similar range', 'Delete outliers', 'Add noise'], correct: 1, time: 40 }
    ],
    hard: [
      { q: 'Explain the bias-variance tradeoff in detail', opts: ['High bias = underfitting, high variance = overfitting', 'No relationship', 'Same concept', 'Opposite of accuracy'], correct: 0, time: 50 },
      { q: 'What is the Bellman equation used for?', opts: ['Regression', 'Reinforcement Learning', 'Classification', 'Clustering'], correct: 1, time: 50 },
      { q: 'Which technique uses kernels for non-linear separation?', opts: ['Linear Regression', 'SVM', 'Naive Bayes', 'K-means'], correct: 1, time: 45 },
      { q: 'What is the vanishing gradient problem?', opts: ['Gradients become too large', 'Gradients approach zero in deep networks', 'No gradients exist', 'Gradients are constant'], correct: 1, time: 50 },
      { q: 'What is the purpose of attention mechanism in transformers?', opts: ['Ignore data', 'Focus on relevant parts of input', 'Speed up training', 'Reduce memory'], correct: 1, time: 50 },
      { q: 'Explain the concept of statistical significance', opts: ['Results are random', 'Results unlikely due to chance', 'Results are wrong', 'Results are perfect'], correct: 1, time: 50 },
      { q: 'What is Markov Chain Monte Carlo (MCMC)?', opts: ['Data cleaning method', 'Sampling technique for probability distributions', 'Visualization tool', 'Storage system'], correct: 1, time: 50 },
      { q: 'What is the difference between L1 and L2 regularization?', opts: ['No difference', 'L1 causes sparsity, L2 shrinks coefficients', 'L1 is faster', 'L2 deletes features'], correct: 1, time: 50 },
      { q: 'What is transfer learning?', opts: ['Training from scratch', 'Using pre-trained model knowledge', 'Deleting models', 'Ignoring previous training'], correct: 1, time: 45 },
      { q: 'Explain the concept of entropy in information theory', opts: ['Measure of order', 'Measure of uncertainty/randomness', 'Measure of speed', 'Measure of size'], correct: 1, time: 50 },
      { q: 'What is the purpose of dropout in neural networks?', opts: ['Delete data', 'Prevent overfitting by randomly dropping neurons', 'Speed up training', 'Increase accuracy always'], correct: 1, time: 45 },
      { q: 'What is the difference between parametric and non-parametric models?', opts: ['No difference', 'Parametric has fixed parameters, non-parametric grows with data', 'Parametric is always better', 'Non-parametric is faster'], correct: 1, time: 50 },
      { q: 'What is the purpose of batch normalization?', opts: ['Delete batches', 'Stabilize and accelerate training', 'Increase batch size', 'Reduce accuracy'], correct: 1, time: 45 },
      { q: 'Explain the concept of convolution in CNNs', opts: ['Random operation', 'Sliding window operation for feature extraction', 'Data deletion', 'Data storage'], correct: 1, time: 50 },
      { q: 'What is the difference between generative and discriminative models?', opts: ['No difference', 'Generative models P(x,y), discriminative models P(y|x)', 'Generative is always better', 'Discriminative is slower'], correct: 1, time: 50 }
    ]
  },
  'software-engineering': {
    easy: [
      { q: 'What does OOP stand for?', opts: ['Object Oriented Programming', 'Object Operating Protocol', 'Organized Operation Programming', 'Online Oriented Process'], correct: 0, time: 30 },
      { q: 'Which is a version control system?', opts: ['GitHub', 'Git', 'GitLab', 'Visual Studio'], correct: 1, time: 30 },
      { q: 'What is a function in programming?', opts: ['A type of variable', 'A reusable block of code', 'A way to store data', 'A programming language'], correct: 1, time: 35 },
      { q: 'What does IDE stand for?', opts: ['Integrated Development Environment', 'Internal Development Editor', 'Integrated Design Environment', 'Interactive Development Engine'], correct: 0, time: 30 },
      { q: 'Which is NOT a programming paradigm?', opts: ['Procedural', 'Functional', 'Sequential', 'Object-oriented'], correct: 2, time: 35 },
      { q: 'What is debugging?', opts: ['Testing code', 'Finding and fixing errors', 'Removing comments', 'Compiling code'], correct: 1, time: 30 },
      { q: 'What is a variable?', opts: ['A fixed value', 'A container for storing data', 'A type of function', 'A programming command'], correct: 1, time: 30 },
      { q: 'Which symbol is used for comments in Python?', opts: ['//', '#', '/*', '--'], correct: 1, time: 30 },
      { q: 'What is an array?', opts: ['A single variable', 'A collection of elements', 'A type of loop', 'A string of text'], correct: 1, time: 35 },
      { q: 'What does API stand for?', opts: ['Application Programming Interface', 'Automatic Programming Interface', 'Application Program Integration', 'Advanced Programming Interface'], correct: 0, time: 30 },
      { q: 'What is a loop used for?', opts: ['Store multiple values', 'Repeat code execution', 'Define functions', 'Create variables'], correct: 1, time: 35 },
      { q: 'Which is a compiled language?', opts: ['Python', 'JavaScript', 'C++', 'Ruby'], correct: 2, time: 35 },
      { q: 'What is refactoring?', opts: ['Rewriting entire code', 'Improving code structure', 'Adding new features', 'Fixing all bugs'], correct: 1, time: 35 },
      { q: 'What is a class in OOP?', opts: ['A type of function', 'A blueprint for objects', 'A data type', 'A variable group'], correct: 1, time: 35 },
      { q: 'What does HTML stand for?', opts: ['Hyper Text Markup Language', 'High Text Markup Language', 'Hyper Transfer Markup Language', 'Home Text Markup Language'], correct: 0, time: 30 }
    ],
    medium: [
      { q: 'What is the SOLID principle in software design?', opts: ['A database type', 'Design principles for maintainable code', 'A programming language', 'A testing framework'], correct: 1, time: 40 },
      { q: 'What is the difference between abstract class and interface?', opts: ['No difference', 'Abstract can have implementation, interface cannot (Java)', 'Interface is faster', 'Abstract is deprecated'], correct: 1, time: 45 },
      { q: 'What is dependency injection?', opts: ['Injecting bugs', 'Design pattern for loose coupling', 'A virus', 'Deleting dependencies'], correct: 1, time: 40 },
      { q: 'What is the purpose of unit testing?', opts: ['Test entire system', 'Test individual components', 'Delete bugs', 'Deploy code'], correct: 1, time: 40 },
      { q: 'What is Big O notation used for?', opts: ['Measuring file size', 'Analyzing algorithm complexity', 'Code formatting', 'Version control'], correct: 1, time: 40 },
      { q: 'What is polymorphism?', opts: ['Having multiple files', 'Objects taking multiple forms', 'Multiple bugs', 'Multiple developers'], correct: 1, time: 40 },
      { q: 'What is a design pattern?', opts: ['UI design', 'Reusable solution to common problems', 'Color scheme', 'Font style'], correct: 1, time: 40 },
      { q: 'What is CI/CD?', opts: ['A programming language', 'Continuous Integration/Deployment', 'A database', 'An IDE'], correct: 1, time: 40 },
      { q: 'What is encapsulation?', opts: ['Hiding code', 'Bundling data with methods', 'Deleting data', 'Encrypting data'], correct: 1, time: 40 },
      { q: 'What is the purpose of a constructor?', opts: ['Destroy objects', 'Initialize objects', 'Delete objects', 'Copy objects'], correct: 1, time: 40 },
      { q: 'What is recursion?', opts: ['A loop', 'Function calling itself', 'An error', 'A variable'], correct: 1, time: 40 },
      { q: 'What is the difference between stack and heap memory?', opts: ['No difference', 'Stack is automatic, heap is manual', 'Stack is slower', 'Heap is automatic'], correct: 1, time: 45 },
      { q: 'What is a callback function?', opts: ['A bug', 'Function passed as argument', 'A loop', 'A class'], correct: 1, time: 40 },
      { q: 'What is the MVC pattern?', opts: ['A database', 'Model-View-Controller architecture', 'A programming language', 'A testing tool'], correct: 1, time: 40 },
      { q: 'What is garbage collection?', opts: ['Deleting code', 'Automatic memory management', 'Code cleanup', 'Bug fixing'], correct: 1, time: 40 }
    ],
    hard: [
      { q: 'Explain the CAP theorem in distributed systems', opts: ['Consistency, Availability, Performance', 'Consistency, Availability, Partition tolerance', 'Code, API, Performance', 'Cache, API, Performance'], correct: 1, time: 50 },
      { q: 'What is the difference between optimistic and pessimistic locking?', opts: ['No difference', 'Optimistic assumes no conflicts, pessimistic locks immediately', 'Optimistic is always better', 'Pessimistic is faster'], correct: 1, time: 50 },
      { q: 'What is eventual consistency?', opts: ['Immediate consistency', 'System becomes consistent over time', 'Never consistent', 'Always inconsistent'], correct: 1, time: 50 },
      { q: 'Explain the purpose of a load balancer', opts: ['Increase bugs', 'Distribute traffic across servers', 'Delete servers', 'Store data'], correct: 1, time: 45 },
      { q: 'What is the actor model in concurrent programming?', opts: ['A design pattern', 'Model where actors communicate via messages', 'A database model', 'A UI pattern'], correct: 1, time: 50 },
      { q: 'What is the difference between mutex and semaphore?', opts: ['No difference', 'Mutex is binary, semaphore can count', 'Mutex is faster', 'Semaphore is deprecated'], correct: 1, time: 50 },
      { q: 'Explain microservices architecture benefits', opts: ['Monolithic is better', 'Independent scaling and deployment', 'More complexity only', 'No benefits'], correct: 1, time: 45 },
      { q: 'What is database sharding?', opts: ['Deleting data', 'Horizontal partitioning of data', 'Backing up data', 'Encrypting data'], correct: 1, time: 50 },
      { q: 'What is the purpose of a circuit breaker pattern?', opts: ['Stop electricity', 'Prevent cascading failures', 'Delete services', 'Speed up services'], correct: 1, time: 50 },
      { q: 'Explain the difference between horizontal and vertical scaling', opts: ['No difference', 'Horizontal adds machines, vertical adds resources', 'Horizontal is always better', 'Vertical is deprecated'], correct: 1, time: 50 },
      { q: 'What is idempotency in API design?', opts: ['Making requests slow', 'Same request produces same result', 'Random results', 'Changing results'], correct: 1, time: 50 },
      { q: 'What is the purpose of containerization?', opts: ['Store files', 'Package applications with dependencies', 'Delete applications', 'Slow down applications'], correct: 1, time: 45 },
      { q: 'Explain the concept of eventual consistency vs strong consistency', opts: ['Same thing', 'Eventual allows temporary inconsistency, strong guarantees immediate consistency', 'Eventual is always better', 'Strong is deprecated'], correct: 1, time: 50 },
      { q: 'What is the saga pattern in microservices?', opts: ['A story', 'Managing distributed transactions', 'A database', 'A testing tool'], correct: 1, time: 50 },
      { q: 'What is the difference between stateful and stateless architecture?', opts: ['No difference', 'Stateful maintains session, stateless does not', 'Stateful is always better', 'Stateless is slower'], correct: 1, time: 50 }
    ]
  },
  'full-stack': {
    easy: [
      { q: 'What does HTML stand for?', opts: ['Hyper Text Markup Language', 'High Text Markup Language', 'Hyper Transfer Markup Language', 'Home Text Marking Language'], correct: 0, time: 30 },
      { q: 'Which is a frontend framework?', opts: ['Django', 'React', 'Node.js', 'MongoDB'], correct: 1, time: 30 },
      { q: 'What is CSS used for?', opts: ['Creating databases', 'Styling web pages', 'Server programming', 'Writing logic'], correct: 1, time: 30 },
      { q: 'Which is a backend language?', opts: ['HTML', 'CSS', 'Node.js', 'Bootstrap'], correct: 2, time: 35 },
      { q: 'What does REST stand for?', opts: ['Representational State Transfer', 'Remote State Transfer', 'Representational System Transfer', 'Real State Transfer'], correct: 0, time: 35 },
      { q: 'What is a database?', opts: ['A web server', 'A system to store data', 'A CSS framework', 'A JavaScript library'], correct: 1, time: 30 },
      { q: 'Which HTTP method retrieves data?', opts: ['POST', 'PUT', 'GET', 'FETCH'], correct: 2, time: 30 },
      { q: 'What is JSON?', opts: ['A JavaScript framework', 'Data interchange format', 'A type of database', 'A styling language'], correct: 1, time: 30 },
      { q: 'What is a cookie in web development?', opts: ['A cache file', 'Small data stored in browser', 'A server log', 'A type of API'], correct: 1, time: 35 },
      { q: 'Which is NOT a database type?', opts: ['SQL', 'NoSQL', 'HTML', 'MongoDB'], correct: 2, time: 30 },
      { q: 'What is responsive design?', opts: ['Fast page loading', 'Adapting to different screen sizes', 'Server optimization', 'Code efficiency'], correct: 1, time: 35 },
      { q: 'What is an endpoint in API?', opts: ['The last line of code', 'A URL where API can access resources', 'A database connection', 'A function name'], correct: 1, time: 35 },
      { q: 'What is localhost?', opts: ['A remote server', 'Your own computer', 'A hosting service', 'An IP address'], correct: 1, time: 30 },
      { q: 'What does CRUD stand for?', opts: ['Create Read Update Delete', 'Create Retrieve Update Deploy', 'Connect Read Upload Delete', 'Create Request Update Display'], correct: 0, time: 35 },
      { q: 'What is a framework?', opts: ['A design template', 'Reusable code structure', 'A type of server', 'A database system'], correct: 1, time: 30 }
    ],
    medium: [
      { q: 'What is the purpose of middleware in Express?', opts: ['Store data', 'Process requests between routes', 'Delete data', 'Display UI'], correct: 1, time: 40 },
      { q: 'What is JWT used for?', opts: ['Styling', 'Authentication/authorization', 'Database queries', 'UI rendering'], correct: 1, time: 40 },
      { q: 'What is the Virtual DOM in React?', opts: ['Real DOM', 'Lightweight copy of real DOM', 'A database', 'A server'], correct: 1, time: 40 },
      { q: 'What is CORS?', opts: ['A database', 'Cross-Origin Resource Sharing', 'A framework', 'A design pattern'], correct: 1, time: 40 },
      { q: 'What is server-side rendering?', opts: ['Client renders everything', 'Server generates HTML', 'Database rendering', 'No rendering'], correct: 1, time: 40 },
      { q: 'What is the difference between SQL and NoSQL?', opts: ['No difference', 'SQL is relational, NoSQL is non-relational', 'SQL is newer', 'NoSQL is always better'], correct: 1, time: 45 },
      { q: 'What is a webhook?', opts: ['A hook in water', 'HTTP callback triggered by events', 'A database query', 'A UI component'], correct: 1, time: 40 },
      { q: 'What is state management in React?', opts: ['Managing country states', 'Managing component data', 'Managing servers', 'Managing databases'], correct: 1, time: 40 },
      { q: 'What is the purpose of Docker?', opts: ['Write code', 'Containerize applications', 'Design UI', 'Query databases'], correct: 1, time: 40 },
      { q: 'What is OAuth?', opts: ['A database', 'Authorization framework', 'A programming language', 'A design tool'], correct: 1, time: 40 },
      { q: 'What is lazy loading?', opts: ['Slow code', 'Loading resources on demand', 'Loading everything at once', 'Never loading'], correct: 1, time: 40 },
      { q: 'What is the difference between session and cookie?', opts: ['No difference', 'Session on server, cookie on client', 'Session is faster', 'Cookie is more secure'], correct: 1, time: 45 },
      { q: 'What is GraphQL?', opts: ['A graph library', 'Query language for APIs', 'A database', 'A framework'], correct: 1, time: 40 },
      { q: 'What is a promise in JavaScript?', opts: ['A guarantee', 'Object representing async operation', 'A function', 'A variable'], correct: 1, time: 40 },
      { q: 'What is the purpose of Redux?', opts: ['Database management', 'State management', 'Styling', 'Routing'], correct: 1, time: 40 }
    ],
    hard: [
      { q: 'Explain server-side rendering vs client-side rendering tradeoffs', opts: ['SSR is always better', 'SSR better SEO/initial load, CSR better interactivity', 'CSR is always better', 'No difference'], correct: 1, time: 50 },
      { q: 'What is the N+1 query problem?', opts: ['No problem', 'Making N+1 database queries instead of 1', 'A good practice', 'Faster queries'], correct: 1, time: 50 },
      { q: 'Explain the difference between WebSocket and HTTP', opts: ['Same thing', 'WebSocket is bidirectional, HTTP is request-response', 'HTTP is newer', 'WebSocket is always better'], correct: 1, time: 50 },
      { q: 'What is the purpose of service workers?', opts: ['Hire workers', 'Enable offline functionality and caching', 'Delete data', 'Style pages'], correct: 1, time: 45 },
      { q: 'Explain database indexing and its tradeoffs', opts: ['No tradeoffs', 'Faster reads but slower writes and more storage', 'Always beneficial', 'Deprecated'], correct: 1, time: 50 },
      { q: 'What is the event loop in Node.js?', opts: ['A loop in code', 'Mechanism for handling async operations', 'A database query', 'A UI element'], correct: 1, time: 50 },
      { q: 'Explain micro-frontends architecture', opts: ['Small screens', 'Breaking frontend into smaller apps', 'Deprecated approach', 'No benefits'], correct: 1, time: 50 },
      { q: 'What is database normalization?', opts: ['Making database normal', 'Organizing data to reduce redundancy', 'Deleting data', 'Backing up data'], correct: 1, time: 50 },
      { q: 'What is the purpose of a reverse proxy?', opts: ['Reverse code', 'Sits in front of servers to forward requests', 'Delete requests', 'Store data'], correct: 1, time: 50 },
      { q: 'Explain optimistic vs pessimistic UI updates', opts: ['No difference', 'Optimistic updates UI immediately, pessimistic waits for confirmation', 'Optimistic is always better', 'Pessimistic is deprecated'], correct: 1, time: 50 },
      { q: 'What is the difference between horizontal and vertical scaling?', opts: ['No difference', 'Horizontal adds servers, vertical adds resources to server', 'Horizontal is always better', 'Vertical is deprecated'], correct: 1, time: 50 },
      { q: 'What is SQL injection and how to prevent it?', opts: ['A good practice', 'Attack via malicious SQL, prevent with prepared statements', 'Cannot be prevented', 'Not dangerous'], correct: 1, time: 50 },
      { q: 'Explain the concept of eventual consistency in distributed systems', opts: ['Immediate consistency', 'System becomes consistent over time', 'Never consistent', 'Always consistent'], correct: 1, time: 50 },
      { q: 'What is the purpose of a CDN?', opts: ['Store code', 'Distribute content geographically for faster delivery', 'Delete content', 'Write code'], correct: 1, time: 45 },
      { q: 'What is tree shaking in webpack?', opts: ['Shaking trees', 'Removing unused code', 'Adding code', 'Breaking code'], correct: 1, time: 50 }
    ]
  }
};

const ADMIN_PIN = process.env.REACT_APP_ADMIN_PIN || '4321';

const ExamSystem = () => {
  const [view, setView] = useState('login');
  const [studentName, setStudentName] = useState('');
  const [direction, setDirection] = useState('');
  const [level, setLevel] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  // removed unused adminView
  const [allExams, setAllExams] = useState([]);
  const [examKey, setExamKey] = useState(null);
  const [activeQuestions, setActiveQuestions] = useState(null);
  const [bannedReason, setBannedReason] = useState(null);

  useEffect(() => {
    if (view === 'admin') {
      
      loadAllExams();
    }
  }, [view]);

 const loadAllExams = async () => {
  try {
    const result = await window.storage.list('exam:', true);
    const storageExams = [];
    if (result && result.keys) {
      for (const key of result.keys) {
        try {
          const data = await window.storage.get(key, true);
          if (data && data.value) {
            storageExams.push(JSON.parse(data.value));
          }
        } catch (err) {
          console.log('Error loading exam:', err);
        }
      }
    }
    
    // Also load from MockAPI to show all results including banned ones
    try {
      const mockResults = await getResultsFromMockApi();
      if (Array.isArray(mockResults)) {
        // Merge MockAPI results with storage results
        const combined = [...storageExams];
        mockResults.forEach(mr => {
          // Add MockAPI items that might not be in storage
          const exists = combined.find(se => 
            se.studentName === mr.name && 
            new Date(se.timestamp).getTime() === new Date(mr.createdAt).getTime()
          );
          if (!exists) {
            combined.push({
              studentName: mr.name,
              score: parseInt(mr.result) || 0,
              timestamp: mr.createdAt,
              endedBy: mr.getBan ? 'banned' : 'completed',
              correctAnswers: '-',
              totalQuestions: '-',
              direction: mr.Direction || '-',
              level: mr.level || '-'
            });
          }
        });
        setAllExams(combined.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      } else {
        setAllExams(storageExams.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      }
    } catch (err) {
      console.log('Error loading MockAPI results:', err);
      setAllExams(storageExams.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
    }
  } catch (error) {
    console.log('Error loading exams:', error);
    setAllExams([]);
  }
};

  const exportExamsAsCSV = () => {
    if (!allExams.length) return;
    const headers = ['timestamp','studentName','direction','level','score','correctAnswers','totalQuestions','status'];
   const rows = allExams.map(e => [
  new Date(e.timestamp).toISOString(),
  e.studentName,
  e.direction,
  e.level,
  e.score,
  e.correctAnswers,
  e.totalQuestions,
  e.endedBy && e.endedBy !== 'completed' ? 'BANNED' : 'COMPLETED'
]);
    const csv = [headers.join(','), ...rows.map(r => r.map(v => {
      const s = String(v ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s;
    }).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exams_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAllExams = async () => {
    try {
      const result = await window.storage.list('exam:', true);
      if (result && result.keys) {
        for (const key of result.keys) {
          try {
            await window.storage.remove(key, true);
          } catch (e) { /* ignore individual errors */ }
        }
      }
      await loadAllExams();
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    if (examStarted && !examSubmitted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && examStarted && !examSubmitted) {
      handleAnswer(null);
    }
  }, [timeLeft, examStarted, examSubmitted]);

  useEffect(() => {
    // Show banned message if previous session was flagged
    try {
      const status = localStorage.getItem('currentExamStatus');
      const reason = localStorage.getItem('currentExamBannedReason');
      if (status === 'banned') {
        setBannedReason(reason || 'tab-hidden');
        setView('banned');
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
 const handleBeforeUnload = (e) => {
  if (examStarted && !examSubmitted) {
    // Synchronously save with beacon for better reliability on page unload
    const correctCount = answers.filter(a => a.isCorrect).length;
    const percentage = Math.round((correctCount / Math.max(answers.length, 1)) * 100);
    const payload = buildMockApiPayload({ 
      studentName, 
      score: percentage, 
      endedBy: 'unload',
      direction,
      level 
    });
    
    // Beacon is synchronous and more reliable during page unload
    postResultBeacon(payload);
    
    try {
      localStorage.setItem('currentExamStatus', 'banned');
      localStorage.setItem('currentExamBannedReason', 'unload');
    } catch (_) {}
    
    e.preventDefault();
    e.returnValue = 'Exam in progress! Are you sure you want to leave?';
    return e.returnValue;
  }
};

   const handleVisibility = async () => {
  if (document.hidden && examStarted && !examSubmitted) {
    await submitExam(answers, 'tab-hidden');
    setBannedReason('tab-hidden');
    setView('banned');
  }
};

const handleFullscreenChange = async () => {
  if (!document.fullscreenElement && examStarted && !examSubmitted) {
    await submitExam(answers, 'fullscreen-exit');
    setBannedReason('fullscreen-exit');
    setView('banned');
  }
};

    const blockBackNavigation = () => {
      if (examStarted && !examSubmitted) {
        window.history.pushState(null, '', window.location.href);
        alert('Back navigation is disabled during the exam.');
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('popstate', blockBackNavigation);
    // Initialize one history state to help block back
    if (examStarted && !examSubmitted) {
      window.history.pushState(null, '', window.location.href);
    }

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('popstate', blockBackNavigation);
    };
  }, [examStarted, examSubmitted, answers]);

  const handleLogin = () => {
    if (studentName.trim() && direction && level) {
      setView('exam');
      setExamStarted(true);
      const baseQuestions = EXAM_QUESTIONS[direction][level];
      // Shuffle options for each question so the correct answer position varies per attempt
      const randomized = baseQuestions.map((q) => {
        const order = q.opts.map((_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        const newOpts = order.map((idx) => q.opts[idx]);
        const newCorrect = order.findIndex((idx) => idx === q.correct);
        return { ...q, opts: newOpts, correct: newCorrect };
      });
      setActiveQuestions(randomized);
      setTimeLeft(randomized[0].time);
      // Create exam key upfront and persist initial attempt data
      const key = `exam:${Date.now()}_${studentName.replace(/\s/g, '_')}`;
      setExamKey(key);
      const initialData = {
        studentName,
        direction,
        level,
        score: 0,
        correctAnswers: 0,
        totalQuestions: randomized.length,
        answers: [],
        timestamp: new Date().toISOString(),
        endedBy: 'in-progress'
      };
      try { window.storage.set(key, JSON.stringify(initialData), true); } catch (_) {}
      try {
        localStorage.setItem('currentExamKey', key);
        localStorage.setItem('currentExamStatus', 'in-progress');
        localStorage.setItem('currentExamMeta', JSON.stringify({ studentName, direction, level }));
      } catch (_) {}
      // Try to enter fullscreen for stricter environment
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    }
  };

  const handleAnswer = async (selectedOption) => {
    const questions = activeQuestions || EXAM_QUESTIONS[direction][level];
    const currentQ = questions[currentQuestion];
    const isCorrect = selectedOption === currentQ.correct;
    
    const newAnswers = [...answers, { 
      question: currentQ.q, 
      selected: selectedOption, 
      correct: currentQ.correct,
      isCorrect 
    }];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(questions[currentQuestion + 1].time);
    } else {
      await submitExam(newAnswers);
    }
  };

const submitExam = async (finalAnswers, endedBy = 'completed') => {
    const correctCount = finalAnswers.filter(a => a.isCorrect).length;
    const totalQuestions = finalAnswers.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    
    setScore(percentage);
    setExamSubmitted(true);

    const examData = {
      studentName,
      direction,
      level,
      score: percentage,
      correctAnswers: correctCount,
      totalQuestions,
      answers: finalAnswers,
      timestamp: new Date().toISOString(),
      endedBy
    };

    try {
      const key = examKey || `exam:${Date.now()}_${studentName.replace(/\s/g, '_')}`;
      await window.storage.set(key, JSON.stringify(examData), true);
      setExamKey(key);
      
      // Always save to MockAPI with requested structure - NOW WITH DIRECTION AND LEVEL
      const payload = buildMockApiPayload({ 
        studentName, 
        score: percentage, 
        endedBy,
        direction,
        level 
      });
      
      if (endedBy !== 'completed') {
        // For banned users, try both methods to ensure save
        try {
          // First attempt: regular fetch (more reliable than beacon)
          await postResultToMockApi(payload);
          console.log('Banned user data saved via fetch');
        } catch (fetchError) {
          console.error('Fetch failed, trying beacon:', fetchError);
          // Fallback: beacon
          const beaconSent = postResultBeacon(payload);
          console.log('Beacon sent:', beaconSent);
        }
        
        try {
          localStorage.setItem('currentExamStatus', 'banned');
          localStorage.setItem('currentExamBannedReason', endedBy);
        } catch (_) {}
      } else {
        // Normal completion
        const saved = await postResultToMockApi(payload);
        console.log('Exam completed and saved:', saved);
        try {
          const list = await getResultsFromMockApi();
          console.log('MockAPI saved item:', saved, 'Total now:', Array.isArray(list) ? list.length : list);
        } catch (_) {}
        try { 
          localStorage.removeItem('currentExamStatus'); 
          localStorage.removeItem('currentExamBannedReason'); 
          localStorage.removeItem('currentExamKey'); 
          localStorage.removeItem('currentExamMeta'); 
        } catch (_) {}
      }
    } catch (error) {
      console.error('Error saving exam:', error);
    }
  };

  const resetExam = () => {
    setView('login');
    setStudentName('');
    setDirection('');
    setLevel('');
    setCurrentQuestion(0);
    setAnswers([]);
    setTimeLeft(0);
    setExamStarted(false);
    setExamSubmitted(false);
    setScore(0);
    setBannedReason(null);
    try { localStorage.removeItem('currentExamStatus'); localStorage.removeItem('currentExamBannedReason'); localStorage.removeItem('currentExamKey'); localStorage.removeItem('currentExamMeta'); } catch (_) {}
  };

  // admin route moved to /admin
const handleAdminLogin = () => {
  const pin = prompt('Enter admin PIN:');
  if (pin === ADMIN_PIN) {
    setView('admin');
  } else {
    alert('Invalid PIN');
  }
};
  if (view === 'banned') {
    let meta = {};
    try {
      const raw = localStorage.getItem('currentExamMeta') || '{}';
      meta = JSON.parse(raw);
    } catch (e) {
      meta = {};
    }
    return (
      <div className="container py-4">
        <div className="bg-white rounded-3 shadow p-4 text-center">
          <XCircle className="text-danger mx-auto mb-3" style={{ width: 64, height: 64 }} />
          <h2 className="h4 text-danger mb-2">You have been banned</h2>
          <p className="text-muted mb-3">Reason: {bannedReason || 'policy violation'}.</p>
          {meta.studentName && (
            <p className="mb-3"><strong>Student:</strong> {meta.studentName}</p>
          )}
          <button className="btn btn-primary" onClick={resetExam}>Back to Login</button>
        </div>
      </div>
    );
  }

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#3b82f6,#a855f7,#ec4899)' }}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full rounded-3 shadow p-4" style={{ maxWidth: 480 }}>
          <div className="text-center mb-8 mb-4 text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-blue-600 mb-3 text-primary" style={{ width: 64, height: 64 }} />
            <h1 className="text-3xl font-bold text-gray-800 mb-2 h3 mb-1">Quiz Qwasar</h1>
            <p className="text-gray-600 text-muted">Enter your details to begin</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 form-label">
                <User className="w-4 h-4 inline mr-2 me-2" />
                Student Name
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent form-control"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 form-label">Direction</label>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent form-select"
              >
                <option value="">Select Direction</option>
                <option value="data-science">Data Science</option>
                <option value="software-engineering">Software Engineering</option>
                <option value="full-stack">Full Stack Development</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 form-label">Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent form-select"
              >
                <option value="">Select Level</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <button
              onClick={handleLogin}
              disabled={!studentName.trim() || !direction || !level}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed btn btn-primary"
            >
              Start Exam
            </button>

            {/* Admin button removed as requested */}
          </div>
        </div>
      </div>
    );
  }

  if (examSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4 d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#22c55e,#3b82f6,#a855f7)' }}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full rounded-3 shadow p-4" style={{ maxWidth: 800 }}>
          <div className="text-center mb-8 mb-4 text-center">
            {score >= 70 ? (
              <CheckCircle className="w-20 h-20 mx-auto mb-4 text-green-500 text-success" style={{ width: 80, height: 80 }} />
            ) : score >= 50 ? (
              <AlertCircle className="w-20 h-20 mx-auto mb-4 text-yellow-500 text-warning" style={{ width: 80, height: 80 }} />
            ) : (
              <XCircle className="w-20 h-20 mx-auto mb-4 text-red-500 text-danger" style={{ width: 80, height: 80 }} />
            )}
            <h1 className="text-3xl font-bold text-gray-800 mb-2 h3 mb-1">Exam Completed!</h1>
            <p className="text-gray-600 text-muted">Great job, {studentName}!</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6 rounded p-4" style={{ background: 'linear-gradient(90deg,#eff6ff,#f5f3ff)' }}>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2 display-5 fw-bold text-primary mb-2">{score}%</div>
              <p className="text-gray-700 text-lg text-dark">
                {answers.filter(a => a.isCorrect).length} out of {answers.length} correct
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4 row g-3 mt-2">
                <div className="bg-white p-3 rounded col-md-6">
                  <p className="text-sm text-gray-600 text-muted small mb-1">Direction</p>
                  <p className="font-semibold capitalize fw-semibold text-capitalize mb-0">{direction.replace('-', ' ')}</p>
                </div>
                <div className="bg-white p-3 rounded col-md-6">
                  <p className="text-sm text-gray-600 text-muted small mb-1">Level</p>
                  <p className="font-semibold capitalize fw-semibold text-capitalize mb-0">{level}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6 max-h-96 overflow-y-auto space-y-3 mb-3" style={{ maxHeight: '24rem', overflowY: 'auto' }}>
            {answers.map((ans, idx) => (
              <div key={idx} className={`p-4 rounded-lg ${ans.isCorrect ? 'bg-green-50' : 'bg-red-50'} ${ans.isCorrect ? 'bg-success bg-opacity-10' : 'bg-danger bg-opacity-10'} mb-2`}>
                <div className="flex items-start gap-3 d-flex align-items-start gap-2">
                  {ans.isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1 text-success" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1 text-danger" />
                  )}
                  <div>
                    <p className="font-medium text-gray-800 mb-1 fw-medium text-dark mb-1">Question {idx + 1}</p>
                    <p className="text-sm text-gray-600 text-muted small">{ans.question}</p>
                    {!ans.isCorrect && (
                      <p className="text-sm text-red-600 mt-1 small text-danger mt-1 mb-0">
                        Your answer: Option {ans.selected !== null ? ans.selected + 1 : 'None'} | 
                        Correct: Option {ans.correct + 1}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={resetExam}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition btn btn-primary"
          >
            Take Another Exam
          </button>
        </div>
      </div>
    );
  }

  const questions = activeQuestions || EXAM_QUESTIONS[direction][level];
  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4" style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#6366f1,#a855f7,#ec4899)' }}>
      <div className="max-w-4xl mx-auto container" style={{ maxWidth: 960 }}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 rounded-3 shadow p-4">
          <div className="flex justify-between items-center mb-6 d-flex justify-content-between align-items-center mb-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 h4 m-0">{studentName}</h2>
              <p className="text-gray-600 capitalize text-muted text-capitalize mb-0">
                {direction.replace('-', ' ')} - {level} Level
              </p>
            </div>
            <div className="text-center">
              <div className={`text-4xl font-bold ${timeLeft <= 10 ? 'text-red-600 animate-pulse' : 'text-blue-600'} fw-bold ${timeLeft <= 10 ? 'text-danger' : 'text-primary'}`} style={{ fontSize: '2rem' }}>
                <Clock className="w-8 h-8 inline mr-2 me-2" />
                {timeLeft}s
              </div>
            </div>
          </div>

          <div className="mb-6 mb-3">
            <div className="flex justify-between text-sm text-gray-600 mb-2 d-flex justify-content-between text-muted small mb-1">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(((currentQuestion) / questions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 progress" style={{ height: 12 }}>
              <div
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-300 progress-bar"
                style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6 rounded p-3" style={{ background: 'linear-gradient(90deg,#eff6ff,#f5f3ff)' }}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 h5 mb-3">{currentQ.q}</h3>
            <div className="space-y-3 d-flex flex-column gap-2">
              {currentQ.opts.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="w-full text-left p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 font-medium text-gray-700 btn btn-outline-primary text-start"
                >
                  <span className="inline-block w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-center leading-8 mr-3 badge bg-primary bg-opacity-10 text-primary me-2" style={{ width: 32 }}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center text-yellow-600 bg-yellow-50 p-3 rounded-lg d-flex align-items-center justify-content-center text-warning bg-warning bg-opacity-10 p-2 rounded">
            <AlertCircle className="w-5 h-5 mr-2 me-2" />
            <p className="text-sm font-medium small fw-medium mb-0">
              Warning: Closing the page will fail the exam automatically!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamSystem;