const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: 123,
    taskNumbers: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Prepare Monthly Report",
        description: "Compile monthly performance report.",
        date: "2026-02-26",
        category: "Reporting"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Client Presentation",
        description: "Prepare client presentation slides.",
        date: "2026-02-27",
        category: "Management"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Team Meeting",
        description: "Attend weekly sync meeting.",
        date: "2026-02-28",
        category: "Management"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Update Dashboard",
        description: "Refresh analytics dashboard.",
        date: "2026-02-20",
        category: "Analytics"
      }
    ]
  },

  {
    id: 2,
    firstName: "Vivaan",
    email: "employee2@example.com",
    password: 123,
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design Landing Page",
        description: "Create landing page design.",
        date: "2026-02-26",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Fix UI Bugs",
        description: "Resolve UI issues.",
        date: "2026-02-25",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Image Optimization",
        description: "Optimize website images.",
        date: "2026-02-21",
        category: "Performance"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Broken Feature Testing",
        description: "Test failed feature deployment.",
        date: "2026-02-22",
        category: "QA"
      }
    ]
  },

  {
    id: 3,
    firstName: "Ishita",
    email: "employee3@example.com",
    password: 123,
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Customer Follow-up",
        description: "Call customers for feedback.",
        date: "2026-02-26",
        category: "Support"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Update Knowledge Base",
        description: "Add FAQs and guides.",
        date: "2026-02-28",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Resolve Tickets",
        description: "Close support tickets.",
        date: "2026-02-22",
        category: "Support"
      }
    ]
  },

  {
    id: 4,
    firstName: "Rohan",
    email: "employee4@example.com",
    password: 123,
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Inventory Check",
        description: "Verify warehouse inventory.",
        date: "2026-02-26",
        category: "Operations"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Order Packaging",
        description: "Supervise packaging.",
        date: "2026-02-27",
        category: "Operations"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Supplier Delay Issue",
        description: "Handle supplier delay.",
        date: "2026-02-23",
        category: "Logistics"
      }
    ]
  },

  {
    id: 5,
    firstName: "Ananya",
    email: "employee5@example.com",
    password: 123,
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Social Media Campaign",
        description: "Launch campaign.",
        date: "2026-02-26",
        category: "Marketing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Content Calendar",
        description: "Plan monthly schedule.",
        date: "2026-03-01",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Email Newsletter",
        description: "Send newsletter.",
        date: "2026-02-22",
        category: "Communication"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Ad Campaign Error",
        description: "Fix failed ad campaign.",
        date: "2026-02-24",
        category: "Marketing"
      }
    ]
  }
];

   const admin=[{
        "id":1,
        "email":"admin@example.com",
        "password":123
    }
   ]

   export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
   }
   
   export const getLocalStorage=()=>{
   const employees=  JSON.parse(localStorage.getItem('employees'))
   const admin=  JSON.parse(localStorage.getItem('admin'))
   
   return{employees,admin}
   }

  //  { "admin":{ "id":1, "email":"admin@example.com", "password":123 } } "do one thing, give each employee(create a data like admin with same password for 5 employees) a task array with 3-10 task with properties like active (true or false), new Task (true or false), completed(true or false), failed(true or false), and task title, task description, task date, category"