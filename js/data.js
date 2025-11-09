// js/data.js
// QUESTIONS: at least 5 per key to match your request
const QUIZ_BANK = {
  dsa: [
    { q: "Time complexity of binary search?", options: ["O(n)","O(log n)","O(n log n)","O(1)"], ans: "O(log n)" },
    { q: "Which DS uses FIFO?", options: ["Stack","Queue","Tree","Graph"], ans: "Queue" },
    { q: "Traversal that gives sorted order in BST?", options: ["Preorder","Inorder","Postorder","Level order"], ans: "Inorder" },
    { q: "Auxiliary space of Merge Sort?", options: ["O(1)","O(log n)","O(n)","O(n^2)"], ans: "O(n)" },
    { q: "Which algorithm finds shortest path (non-negative)?", options: ["Dijkstra","Kruskal","Prim","Bellman-Ford"], ans: "Dijkstra" }
  ],
  dbms: [
    { q: "Which normal form eliminates transitive dependency?", options: ["1NF","2NF","3NF","BCNF"], ans: "3NF" },
    { q: "SQL command to remove a table?", options: ["DELETE TABLE","DROP TABLE","REMOVE TABLE","TRUNCATE TABLE"], ans: "DROP TABLE" },
    { q: "ACID stands for?", options: ["Atomicity Consistency Isolation Durability","Availability Consistency Isolation Durability","Atomicity Concurrency Integrity Durability","None"], ans: "Atomicity Consistency Isolation Durability" },
    { q: "Purpose of normalization?", options: ["Speed up queries","Remove redundancy","Encrypt data","Backup"], ans: "Remove redundancy" },
    { q: "Which index is best for range queries?", options: ["Hash index","B-Tree index","Bitmap index","No index"], ans: "B-Tree index" }
  ],
  system: [
    { q: "What does a load balancer do?", options: ["Distributes traffic","Stores CSS","Encrypts data","Compiles code"], ans: "Distributes traffic" },
    { q: "CAP theorem includes?", options: ["Consistency Availability Partition-tolerance","Cache API Performance","Central Access Protocol","None"], ans: "Consistency Availability Partition-tolerance" },
    { q: "CDN helps with?", options: ["Faster content delivery","Code debugging","System logging","Compiling code"], ans: "Faster content delivery" },
    { q: "Microservices commonly use?", options: ["HTTP/REST","USB","FTP","SMTP"], ans: "HTTP/REST" },
    { q: "Sharding refers to?", options: ["Vertical scaling","Horizontal partitioning of data","Caching","Load balancing"], ans: "Horizontal partitioning of data" }
  ],
  os: [
    { q: "What is a process?", options: ["Program in memory","Function","Hardware","None"], ans: "Program in memory" },
    { q: "Which scheduling algorithm is preemptive?", options: ["FCFS","SJF (non-preemptive)","Round Robin","None"], ans: "Round Robin" },
    { q: "What is a deadlock?", options: ["Single process waiting","Multiple processes waiting for resources","No processes","Only OS crashes"], ans: "Multiple processes waiting for resources" },
    { q: "Virtual memory uses?", options: ["Cache","Disk as RAM","Registers","None"], ans: "Disk as RAM" },
    { q: "Which is a synchronization primitive?", options: ["Semaphore","Compiler","Linker","Loader"], ans: "Semaphore" }
  ],
  cn: [
    { q: "Which layer handles routing?", options: ["Application","Transport","Network","Data Link"], ans: "Network" },
    { q: "TCP provides?", options: ["Connectionless","Reliable ordered delivery","No error checking","Simplex"], ans: "Reliable ordered delivery" },
    { q: "IP stands for?", options: ["Internet Protocol","Internal Port","Internet Packet","None"], ans: "Internet Protocol" },
    { q: "Which device works at data link layer?", options: ["Router","Switch","Hub","Repeater"], ans: "Switch" },
    { q: "Subnet mask is used for?", options: ["Encryption","IP range division","Routing protocol","None"], ans: "IP range division" }
  ],
  behavioral: [
    { q: "STAR method stands for?", options: ["Situation Task Action Result","Start Task Action Review","Simple Task Analysis Report","Stop Task Action Repeat"], ans: "Situation Task Action Result" },
    { q: "How to answer weakness?", options: ["Hide it","Blame others","Show improvement","Lie"], ans: "Show improvement" },
    { q: "How to resolve team conflict?", options: ["Avoid it","Listen & mediate","Blame manager","Quit"], ans: "Listen & mediate" },
    { q: "If you failed a project, you should?", options: ["Learn & explain","Hide it","Blame client","Ignore"], ans: "Learn & explain" },
    { q: "Explain resume gap by?", options: ["Skills learned","Fake story","Blame company","Ignore"], ans: "Skills learned" }
  ]
};

// Resources (YouTube playlists & articles per subject)
const RESOURCES_BANK = {
  dsa: {
    videos: [
      { title: "Striver A2Z DSA (playlist)", url: "https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz" },
      { title: "Take U Forward - curated problems", url: "https://takeuforward.org/" }
    ],
    articles: [
      { title: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/" },
      { title: "GeeksforGeeks DSA", url: "https://www.geeksforgeeks.org/data-structures/" }
    ],
    checklist: [
      { id: "dsa-1", title: "Watch Striver: first 10 videos" },
      { id: "dsa-2", title: "Practice 10 binary search problems" },
      { id: "dsa-3", title: "Solve 5 linked list problems" },
      { id: "dsa-4", title: "Read Big-O cheat sheet" },
      { id: "dsa-5", title: "Attempt 10 medium problems on LeetCode" }
    ]
  },
  dbms: {
    videos: [
      { title: "DBMS Full Course - GATE Crash", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRj2P0J1OGk1vF4m3X2k1KcT" }
    ],
    articles: [
      { title: "DBMS - GeeksforGeeks", url: "https://www.geeksforgeeks.org/dbms/" },
      { title: "Normalization - Tutorialspoint", url: "https://www.tutorialspoint.com/dbms/dbms_normalization.htm" }
    ],
    checklist: [
      { id: "dbms-1", title: "Watch DBMS basics (tables, keys)" },
      { id: "dbms-2", title: "Practice normalization problems" },
      { id: "dbms-3", title: "Write SQL queries on sample DB" },
      { id: "dbms-4", title: "Study transactions & indexes" },
      { id: "dbms-5", title: "Solve 10 SQL problems" }
    ]
  },
  system: {
    videos: [
      { title: "System Design - Gaurav Sen (playlist)", url: "https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX" }
    ],
    articles: [
      { title: "System design primer", url: "https://github.com/donnemartin/system-design-primer" }
    ],
    checklist: [
      { id: "sys-1", title: "Watch Load balancer & CDN videos" },
      { id: "sys-2", title: "Study CAP theorem & replication" },
      { id: "sys-3", title: "Draw system designs for common apps" },
      { id: "sys-4", title: "Practice scalability questions" },
      { id: "sys-5", title: "Read system design primer" }
    ]
  },
  os: {
    videos: [
      { title: "Operating Systems - Neso Academy (playlist)", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRj2v5j0rP2V8V0N0k8Yh2iB" }
    ],
    articles: [
      { title: "Operating Systems - GeeksforGeeks", url: "https://www.geeksforgeeks.org/operating-systems/" }
    ],
    checklist: [
      { id: "os-1", title: "Watch process & scheduling videos" },
      { id: "os-2", title: "Practice deadlock examples" },
      { id: "os-3", title: "Write OS concept notes" },
      { id: "os-4", title: "Solve synchronization problems" },
      { id: "os-5", title: "Review virtual memory" }
    ]
  },
  cn: {
    videos: [
      { title: "Computer Networks - Neso Academy", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRim6J2w8Kp0u2P_f3l2d1Yl" }
    ],
    articles: [
      { title: "Computer Networks - GeeksforGeeks", url: "https://www.geeksforgeeks.org/computer-networking-tutorials/" }
    ],
    checklist: [
      { id: "cn-1", title: "Watch TCP/IP & OSI videos" },
      { id: "cn-2", title: "Practice subnetting questions" },
      { id: "cn-3", title: "Study routing basics" },
      { id: "cn-4", title: "Solve network problems" },
      { id: "cn-5", title: "Review protocols and layers" }
    ]
  },
  behavioral: {
    videos: [
      { title: "STAR Interview Technique", url: "https://www.youtube.com/watch?v=dWK26jZgsM8" }
    ],
    articles: [
      { title: "How to tell a great story in an interview - HBR", url: "https://hbr.org/2019/02/how-to-tell-a-great-story-in-an-interview" }
    ],
    checklist: [
      { id: "beh-1", title: "Prepare 3 STAR stories" },
      { id: "beh-2", title: "Practice common HR questions" },
      { id: "beh-3", title: "Record answers and improve" }
    ]
  }
};
