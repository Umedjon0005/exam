import { AlertCircle, BookOpen, CheckCircle, Clock, User, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildMockApiPayload, getResultsFromMockApi, postResultBeacon, postResultToMockApi } from './api';

const EXAM_QUESTIONS = {
  'data-science': {
    easy: [
      { q: 'What does CSV mean?', opts: ['Comma Separated Values', 'Cell Structured Values', 'Column System Variables', 'Common Separated Values'], correct: 0, time: 30 },
      { q: 'Which tool is used for data work in Python?', opts: ['NumPy for calculations', 'Pandas for data tables', 'TensorFlow for learning', 'Matplotlib for charts'], correct: 1, time: 35 },
      { q: 'Why do we use data charts?', opts: ['To clean the data well', 'To show info clearly', 'To save storage space', 'To process data faster'], correct: 1, time: 30 },
      { q: 'Which chart shows changes over time?', opts: ['Pie chart shows parts', 'Line chart shows trends', 'Bar chart compares data', 'Histogram shows groups'], correct: 1, time: 35 },
      { q: 'What does SQL mean?', opts: ['System Query Language', 'Standard Query Language', 'Structured Query Language', 'Simple Question Language'], correct: 2, time: 30 },
      { q: 'Which number is in the middle of data?', opts: ['Mean is the average value', 'Mode is most common value', 'Median is the middle value', 'Range is difference value'], correct: 2, time: 35 },
      { q: 'Why do we clean data?', opts: ['To make data look pretty', 'To remove errors and mistakes', 'To sort data in order', 'To reduce the file size'], correct: 1, time: 40 },
      { q: 'Which Python tool works with numbers?', opts: ['Pandas works with tables', 'NumPy works with numbers', 'TensorFlow works with AI', 'Matplotlib works with charts'], correct: 1, time: 35 },
      { q: 'What is a DataFrame?', opts: ['A single list of data', 'A table with row labels', 'A chart for data display', 'A simple array of numbers'], correct: 1, time: 35 },
      { q: 'Which is supervised learning?', opts: ['Clustering groups similar data', 'Classification predicts categories', 'Grouping finds data patterns', 'Analysis explores the data'], correct: 1, time: 40 },
      { q: 'What does API mean?', opts: ['Application Program Integration', 'Application Programming Interface', 'Automatic Programming Interface', 'Advanced Programming Integration'], correct: 1, time: 30 },
      { q: 'What is EDA for?', opts: ['To export data to files', 'To understand data patterns', 'To edit the data values', 'To execute data operations'], correct: 1, time: 35 },
      { q: 'Best file format for data?', opts: ['TXT stores plain text data', 'CSV stores table data simply', 'JSON stores nested data well', 'XLSX stores formatted data'], correct: 1, time: 30 },
      { q: 'What is overfitting?', opts: ['Model trains very slowly', 'Model memorizes training data', 'Model performs very well', 'Model learns data perfectly'], correct: 1, time: 40 },
      { q: 'What does ETL mean?', opts: ['Extract Transform Load data', 'Export Transfer Load data', 'Extract Transfer Link data', 'Edit Transform List data'], correct: 0, time: 35 }
    ],
    medium: [
      { q: 'How fast is binary search?', opts: ['O(1) is constant time', 'O(log n) is logarithmic', 'O(n) is linear time', 'O(n²) is quadratic time'], correct: 1, time: 40 },
      { q: 'Which reduces dimensions?', opts: ['K-means clusters the data', 'PCA reduces the dimensions', 'Regression predicts the values', 'Decision tree splits data'], correct: 1, time: 40 },
      { q: 'What is cross-validation for?', opts: ['To clean data properly', 'To check model performance', 'To store data safely', 'To visualize data clearly'], correct: 1, time: 45 },
      { q: 'Best metric for imbalanced data?', opts: ['Accuracy measures all correct', 'F1-score balances precision recall', 'MSE measures squared errors', 'R-squared measures fit quality'], correct: 1, time: 40 },
      { q: 'Bagging vs Boosting difference?', opts: ['Both build models same way', 'Bagging parallel boosting sequential', 'Bagging is much faster method', 'Boosting uses less memory space'], correct: 1, time: 45 },
      { q: 'What does regularization do?', opts: ['Makes the model complex', 'Stops the model overfitting', 'Increases the training time', 'Deletes unnecessary features'], correct: 1, time: 40 },
      { q: 'How to handle missing data by guessing?', opts: ['Deletion removes missing data', 'Imputation predicts missing data', 'Ignoring skips missing data', 'Duplication copies other data'], correct: 1, time: 40 },
      { q: 'What is curse of dimensionality?', opts: ['Too few features available', 'Too many features cause sparsity', 'Perfect dataset with no issues', 'No correlation between features'], correct: 1, time: 45 },
      { q: 'Best for time series prediction?', opts: ['K-means clusters the data', 'ARIMA forecasts time series', 'K-NN finds nearest neighbors', 'Naive Bayes classifies the data'], correct: 1, time: 40 },
      { q: 'What does AUC-ROC measure?', opts: ['Model training speed rate', 'Classification model performance quality', 'Dataset size and dimensions', 'Training time and duration'], correct: 1, time: 40 },
      { q: 'What is feature engineering?', opts: ['Deleting unnecessary features completely', 'Creating new useful features smartly', 'Encrypting features for security', 'Ignoring features that are bad'], correct: 1, time: 40 },
      { q: 'Which sampling keeps class balance?', opts: ['Simple random picks any data', 'Stratified maintains class proportions', 'Systematic uses fixed intervals', 'Cluster groups similar data'], correct: 1, time: 45 },
      { q: 'Gradient descent is used for?', opts: ['Cleaning data from errors', 'Optimization of model parameters', 'Visualization of the data', 'Storage of large data'], correct: 1, time: 40 },
      { q: 'What is ensemble learning?', opts: ['Using only one model', 'Combining multiple models together', 'Deleting unnecessary models', 'Ignoring models that fail'], correct: 1, time: 40 },
      { q: 'Why normalize data?', opts: ['To increase all values', 'To scale features similarly', 'To delete outlier values', 'To add random noise'], correct: 1, time: 40 }
    ],
    hard: [
      { q: 'Explain bias-variance tradeoff', opts: ['Both are same concept always', 'High bias underfit variance overfit', 'They have no relationship', 'It is opposite of accuracy'], correct: 1, time: 50 },
      { q: 'Bellman equation is for?', opts: ['Regression predicts continuous values', 'Clustering groups similar data points', 'Reinforcement learning optimal policy', 'Classification predicts data categories'], correct: 2, time: 50 },
      { q: 'Which uses kernels for non-linear split?', opts: ['Linear regression fits straight line', 'SVM uses kernels for separation', 'Naive Bayes uses probability theory', 'K-means uses distance clustering'], correct: 1, time: 45 },
      { q: 'What is vanishing gradient problem?', opts: ['Gradients become too large', 'Gradients become zero in deep nets', 'No gradients exist at all', 'Gradients stay constant always'], correct: 1, time: 50 },
      { q: 'Attention mechanism purpose?', opts: ['To ignore irrelevant data', 'To focus on important input parts', 'To reduce memory usage', 'To speed up training time'], correct: 1, time: 50 },
      { q: 'What is statistical significance?', opts: ['Results are completely random', 'Results unlikely by chance alone', 'Results are always wrong', 'Results are always perfect'], correct: 1, time: 50 },
      { q: 'What is MCMC?', opts: ['Data cleaning method for errors', 'Sampling for probability distributions', 'Visualization tool for charts', 'Storage system for databases'], correct: 1, time: 50 },
      { q: 'L1 vs L2 regularization?', opts: ['L1 sparsity L2 shrinks weights', 'No difference both are same', 'L1 is much faster method', 'L2 deletes features completely'], correct: 0, time: 50 },
      { q: 'What is transfer learning?', opts: ['Training model from scratch', 'Using pretrained model knowledge', 'Deleting old models completely', 'Ignoring previous training data'], correct: 1, time: 45 },
      { q: 'What is entropy?', opts: ['Measure of data order', 'Measure of uncertainty randomness', 'Measure of speed rate', 'Measure of data size'], correct: 1, time: 50 },
      { q: 'Dropout purpose in neural networks?', opts: ['To delete training data', 'To stop overfitting by dropping', 'To speed up training', 'To always increase accuracy'], correct: 1, time: 45 },
      { q: 'Parametric vs non-parametric models?', opts: ['Parametric fixed non-parametric grows', 'No difference both are same', 'Parametric is always better model', 'Non-parametric is faster always'], correct: 0, time: 50 },
      { q: 'Why use batch normalization?', opts: ['To delete batches completely', 'To stabilize and speed training', 'To increase batch size', 'To reduce model accuracy'], correct: 1, time: 45 },
      { q: 'What is convolution in CNNs?', opts: ['Random operation on data', 'Sliding window for feature extraction', 'Data deletion from network', 'Data storage in memory'], correct: 1, time: 50 },
      { q: 'Generative vs discriminative models?', opts: ['Generative P(x,y) discriminative P(y|x)', 'No difference both same', 'Generative is always better', 'Discriminative is slower always'], correct: 0, time: 50 }
    ]
  },
  'software-engineering': {
    easy: [
      { q: 'What does OOP mean?', opts: ['Object Operating Protocol', 'Object Oriented Programming', 'Online Oriented Process', 'Organized Operation Program'], correct: 1, time: 30 },
      { q: 'Which is version control?', opts: ['GitHub is web platform', 'Git is version control', 'GitLab is web platform', 'Visual Studio is IDE'], correct: 1, time: 30 },
      { q: 'What is a function?', opts: ['A type of variable', 'Reusable block of code', 'A way to store data', 'A programming language'], correct: 1, time: 35 },
      { q: 'What does IDE mean?', opts: ['Integrated Development Environment', 'Internal Development Editor', 'Interactive Development Engine', 'Integrated Design Environment'], correct: 0, time: 30 },
      { q: 'Which is NOT a paradigm?', opts: ['Procedural programming paradigm', 'Sequential programming paradigm', 'Functional programming paradigm', 'Object-oriented paradigm'], correct: 1, time: 35 },
      { q: 'What is debugging?', opts: ['Testing code for errors', 'Finding and fixing errors', 'Removing code comments', 'Compiling source code'], correct: 1, time: 30 },
      { q: 'What is a variable?', opts: ['A fixed value storage', 'Container for storing data', 'A type of function', 'A programming command'], correct: 1, time: 30 },
      { q: 'Python comment symbol?', opts: ['Double slash // symbol', 'Slash star /* symbol', 'Hash tag # symbol', 'Double dash -- symbol'], correct: 2, time: 30 },
      { q: 'What is an array?', opts: ['A single variable only', 'Collection of elements together', 'A type of loop', 'A string of text'], correct: 1, time: 35 },
      { q: 'What does API mean?', opts: ['Application Programming Interface', 'Automatic Programming Interface', 'Application Program Integration', 'Advanced Programming Interface'], correct: 0, time: 30 },
      { q: 'Loop is used for?', opts: ['To store multiple values', 'To repeat code execution', 'To define new functions', 'To create new variables'], correct: 1, time: 35 },
      { q: 'Which is compiled language?', opts: ['Python is interpreted language', 'JavaScript is interpreted language', 'C++ is compiled language', 'Ruby is interpreted language'], correct: 2, time: 35 },
      { q: 'What is refactoring?', opts: ['Rewriting all code completely', 'Improving existing code structure', 'Adding new features only', 'Fixing all bugs found'], correct: 1, time: 35 },
      { q: 'What is a class in OOP?', opts: ['A type of function', 'Blueprint for creating objects', 'A basic data type', 'A variable group container'], correct: 1, time: 35 },
      { q: 'What does HTML mean?', opts: ['Hyper Text Markup Language', 'High Text Markup Language', 'Hyper Transfer Markup Language', 'Home Text Markup Language'], correct: 0, time: 30 }
    ],
    medium: [
      { q: 'What is SOLID principle?', opts: ['A type of database', 'Design principles for maintainable code', 'A new programming language', 'A software testing framework'], correct: 1, time: 40 },
      { q: 'Abstract class vs interface?', opts: ['Abstract can have implementation code', 'No difference both are same', 'Interface is much faster', 'Abstract class is now deprecated'], correct: 0, time: 45 },
      { q: 'What is dependency injection?', opts: ['Injecting bugs into code', 'Design pattern for loose coupling', 'A computer virus type', 'Deleting code dependencies'], correct: 1, time: 40 },
      { q: 'Unit testing purpose?', opts: ['To test entire system', 'To test individual components', 'To delete bugs completely', 'To deploy code production'], correct: 1, time: 40 },
      { q: 'Big O notation for?', opts: ['Measuring total file size', 'Analyzing algorithm complexity', 'Formatting code style', 'Version control system'], correct: 1, time: 40 },
      { q: 'What is polymorphism?', opts: ['Having multiple files', 'Objects taking multiple forms', 'Having multiple bugs', 'Having multiple developers'], correct: 1, time: 40 },
      { q: 'What is design pattern?', opts: ['User interface design', 'Reusable solution to problems', 'Application color scheme', 'Application font style'], correct: 1, time: 40 },
      { q: 'What is CI/CD?', opts: ['A new programming language', 'Continuous Integration Deployment', 'A type of database', 'An integrated development environment'], correct: 1, time: 40 },
      { q: 'What is encapsulation?', opts: ['Hiding all code', 'Bundling data with methods', 'Deleting data completely', 'Encrypting data securely'], correct: 1, time: 40 },
      { q: 'Constructor purpose?', opts: ['To destroy objects', 'To initialize objects', 'To delete objects', 'To copy objects'], correct: 1, time: 40 },
      { q: 'What is recursion?', opts: ['A type of loop', 'Function calling itself', 'A programming error', 'A global variable'], correct: 1, time: 40 },
      { q: 'Stack vs heap memory?', opts: ['Stack automatic heap manual', 'No difference both same', 'Stack is slower', 'Heap is automatic'], correct: 0, time: 45 },
      { q: 'What is callback function?', opts: ['A programming bug', 'Function passed as argument', 'A type of loop', 'A class definition'], correct: 1, time: 40 },
      { q: 'What is MVC pattern?', opts: ['A type of database', 'Model View Controller architecture', 'A programming language', 'A software testing tool'], correct: 1, time: 40 },
      { q: 'What is garbage collection?', opts: ['Deleting old code', 'Automatic memory management system', 'Manual code cleanup', 'Fixing bugs manually'], correct: 1, time: 40 }
    ],
    hard: [
      { q: 'Explain CAP theorem', opts: ['Code API Performance', 'Consistency Availability Partition tolerance', 'Cache API Performance', 'Consistency Availability Performance'], correct: 1, time: 50 },
      { q: 'Optimistic vs pessimistic locking?', opts: ['Optimistic assumes no conflicts', 'No difference both are same', 'Optimistic is always better', 'Pessimistic is faster always'], correct: 0, time: 50 },
      { q: 'What is eventual consistency?', opts: ['Immediate consistency always', 'System becomes consistent over time', 'Never becomes consistent', 'Always remains inconsistent'], correct: 1, time: 50 },
      { q: 'Load balancer purpose?', opts: ['To increase bugs', 'To distribute traffic across servers', 'To delete servers', 'To store data'], correct: 1, time: 45 },
      { q: 'What is actor model?', opts: ['A design pattern only', 'Actors communicate via messages', 'A database model type', 'A user interface pattern'], correct: 1, time: 50 },
      { q: 'Mutex vs semaphore?', opts: ['Mutex binary semaphore can count', 'No difference both are same', 'Mutex is faster method', 'Semaphore is now deprecated'], correct: 0, time: 50 },
      { q: 'Microservices benefits?', opts: ['Monolithic is better', 'Independent scaling and deployment', 'Only adds more complexity', 'There are no benefits'], correct: 1, time: 45 },
      { q: 'What is database sharding?', opts: ['Deleting old data', 'Horizontal partitioning of data', 'Backing up data', 'Encrypting data securely'], correct: 1, time: 50 },
      { q: 'Circuit breaker pattern purpose?', opts: ['To stop electricity', 'To prevent cascading failures', 'To delete services', 'To speed up services'], correct: 1, time: 50 },
      { q: 'Horizontal vs vertical scaling?', opts: ['Horizontal adds machines vertical resources', 'No difference both are same', 'Horizontal is always better', 'Vertical is now deprecated'], correct: 0, time: 50 },
      { q: 'What is idempotency?', opts: ['Making requests slow', 'Same request same result', 'Producing random results', 'Producing changing results'], correct: 1, time: 50 },
      { q: 'Containerization purpose?', opts: ['To store files', 'To package apps with dependencies', 'To delete apps', 'To slow down apps'], correct: 1, time: 45 },
      { q: 'Eventual vs strong consistency?', opts: ['Eventual allows temporary inconsistency', 'Both are same thing', 'Eventual is always better', 'Strong is now deprecated'], correct: 0, time: 50 },
      { q: 'What is saga pattern?', opts: ['A story pattern', 'Managing distributed transactions', 'A database pattern', 'A testing tool'], correct: 1, time: 50 },
      { q: 'Stateful vs stateless?', opts: ['Stateful maintains session stateless not', 'No difference both same', 'Stateful is always better', 'Stateless is slower always'], correct: 0, time: 50 }
    ]
  },
  'full-stack': {
    easy: [
      { q: 'What does HTML mean?', opts: ['High Text Markup Language', 'Hyper Text Markup Language', 'Hyper Transfer Markup Language', 'Home Text Markup Language'], correct: 1, time: 30 },
      { q: 'Which is frontend framework?', opts: ['Django is backend framework', 'Node.js is backend runtime', 'React is frontend framework', 'MongoDB is database system'], correct: 2, time: 30 },
      { q: 'CSS is used for?', opts: ['Creating database tables', 'Styling web pages nicely', 'Server side programming', 'Writing business logic'], correct: 1, time: 30 },
      { q: 'Which is backend language?', opts: ['HTML markup language', 'CSS styling language', 'Node.js backend runtime', 'Bootstrap CSS framework'], correct: 2, time: 35 },
      { q: 'What does REST mean?', opts: ['Representational State Transfer', 'Remote State Transfer', 'Representational System Transfer', 'Real State Transfer'], correct: 0, time: 35 },
      { q: 'What is a database?', opts: ['A web server system', 'System to store data', 'A CSS framework tool', 'A JavaScript library'], correct: 1, time: 30 },
      { q: 'Which HTTP gets data?', opts: ['POST sends data', 'PUT updates data', 'GET retrieves data', 'DELETE removes data'], correct: 2, time: 30 },
      { q: 'What is JSON?', opts: ['A JavaScript framework', 'Data interchange format', 'A type of database', 'A styling language'], correct: 1, time: 30 },
      { q: 'What is a cookie?', opts: ['A cache file', 'Small data in browser', 'A server log', 'A type of API'], correct: 1, time: 35 },
      { q: 'Which is NOT a database?', opts: ['SQL is database', 'NoSQL is database', 'HTML is markup', 'MongoDB is database'], correct: 2, time: 30 },
      { q: 'What is responsive design?', opts: ['Fast page loading', 'Adapts to screen sizes', 'Server optimization', 'Code efficiency'], correct: 1, time: 35 },
      { q: 'What is API endpoint?', opts: ['The last line of code', 'URL where API accesses resources', 'A database connection point', 'A function name definition'], correct: 1, time: 35 },
      { q: 'What is localhost?', opts: ['A remote server', 'A hosting service', 'Your own computer', 'An IP address'], correct: 2, time: 30 },
      { q: 'What does CRUD mean?', opts: ['Create Read Update Delete', 'Create Retrieve Update Deploy', 'Connect Read Upload Delete', 'Create Request Update Display'], correct: 0, time: 35 },
      { q: 'What is a framework?', opts: ['A design template', 'A type of server', 'Reusable code structure', 'A database system'], correct: 2, time: 30 }
    ],
    medium: [
      { q: 'Middleware in Express for?', opts: ['To store data permanently', 'To process requests between routes', 'To delete data completely', 'To display user interface'], correct: 1, time: 40 },
      { q: 'JWT is used for?', opts: ['For styling pages', 'For authentication authorization', 'For database queries', 'For UI rendering'], correct: 1, time: 40 },
      { q: 'What is Virtual DOM?', opts: ['The real DOM', 'A database system', 'Lightweight copy of DOM', 'A server system'], correct: 2, time: 40 },
      { q: 'What is CORS?', opts: ['A database system', 'A framework tool', 'Cross Origin Resource Sharing', 'A design pattern'], correct: 2, time: 40 },
      { q: 'What is server-side rendering?', opts: ['Client renders everything', 'Database renders data', 'Server generates HTML', 'No rendering happens'], correct: 2, time: 40 },
      { q: 'SQL vs NoSQL?', opts: ['SQL relational NoSQL non-relational', 'No difference both same', 'SQL is newer', 'NoSQL is always better'], correct: 0, time: 45 },
      { q: 'What is a webhook?', opts: ['A hook in water', 'A database query', 'HTTP callback by events', 'A UI component'], correct: 2, time: 40 },
      { q: 'State management in React?', opts: ['Managing country states', 'Managing server states', 'Managing component data', 'Managing database data'], correct: 2, time: 40 },
      { q: 'Docker is for?', opts: ['To write code', 'To design UI', 'To containerize applications', 'To query databases'], correct: 2, time: 40 },
      { q: 'What is OAuth?', opts: ['A database system', 'A programming language', 'Authorization framework', 'A design tool'], correct: 2, time: 40 },
      { q: 'What is lazy loading?', opts: ['Slow code execution', 'Load all at once', 'Load resources on demand', 'Never load resources'], correct: 2, time: 40 },
      { q: 'Session vs cookie?', opts: ['Session server cookie client', 'No difference both same', 'Session is faster', 'Cookie more secure'], correct: 0, time: 45 },
      { q: 'What is GraphQL?', opts: ['A graph library', 'A database system', 'Query language for APIs', 'A web framework'], correct: 2, time: 40 },
      { q: 'What is a promise?', opts: ['A guarantee statement', 'A function definition', 'Object for async operation', 'A variable type'], correct: 2, time: 40 },
      { q: 'Redux purpose?', opts: ['Database management', 'Styling components', 'State management', 'Routing pages'], correct: 2, time: 40 }
    ],
    hard: [
      { q: 'SSR vs CSR tradeoffs?', opts: ['SSR is always better', 'SSR better SEO CSR better interactivity', 'CSR is always better', 'No difference both same'], correct: 1, time: 50 },
      { q: 'What is N+1 query problem?', opts: ['No problem exists', 'A good practice', 'Making N+1 queries instead of 1', 'Makes queries faster'], correct: 2, time: 50 },
      { q: 'WebSocket vs HTTP?', opts: ['WebSocket bidirectional HTTP request response', 'Both are same thing', 'HTTP is newer protocol', 'WebSocket is always better'], correct: 0, time: 50 },
      { q: 'Service workers for?', opts: ['To hire workers', 'To delete data', 'Enable offline functionality caching', 'To style pages'], correct: 2, time: 45 },
      { q: 'Database indexing tradeoffs?', opts: ['Faster reads slower writes storage', 'No tradeoffs at all', 'Always beneficial only', 'Old deprecated method'], correct: 0, time: 50 },
      { q: 'Event loop in Node.js?', opts: ['A loop in code', 'A database query', 'Mechanism for async operations', 'A UI element'], correct: 2, time: 50 },
      { q: 'What is micro-frontends?', opts: ['For small screens', 'Old deprecated approach', 'Breaking frontend into smaller apps', 'Has no benefits'], correct: 2, time: 50 },
      { q: 'What is database normalization?', opts: ['Making database normal', 'Deleting old data', 'Organize data reduce redundancy', 'Backing up data'], correct: 2, time: 50 },
      { q: 'Reverse proxy purpose?', opts: ['To reverse code', 'To delete requests', 'Sits front forwards requests', 'To store data'], correct: 2, time: 50 },
      { q: 'Optimistic vs pessimistic UI updates?', opts: ['Optimistic updates now pessimistic waits', 'No difference both same', 'Optimistic is always better', 'Pessimistic is now deprecated'], correct: 0, time: 50 },
      { q: 'Horizontal vs vertical scaling?', opts: ['Horizontal servers vertical resources', 'No difference both same', 'Horizontal is always better', 'Vertical is now deprecated'], correct: 0, time: 50 },
      { q: 'What is SQL injection?', opts: ['A good practice', 'Cannot be prevented', 'Attack via malicious SQL statements', 'Not dangerous at all'], correct: 2, time: 50 },
      { q: 'What is eventual consistency?', opts: ['Immediate consistency always', 'Never becomes consistent', 'System becomes consistent over time', 'Always remains consistent'], correct: 2, time: 50 },
      { q: 'CDN purpose?', opts: ['To store code', 'To delete content', 'Distribute content for faster delivery', 'To write code'], correct: 2, time: 45 },
      { q: 'What is tree shaking?', opts: ['Shaking real trees', 'Adding more code', 'Remove unused code', 'Breaking the code'], correct: 2, time: 50 }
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