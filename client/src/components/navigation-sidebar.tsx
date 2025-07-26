import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on "Industrial Society and Its Future" content
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    // Introduction 
    { id: "section-1", title: "Introduction - Industrial Revolution", level: 0 },
    { id: "section-2", title: "The Psychology of Modern Leftism", level: 0 },
    { id: "section-3", title: "Feelings of Inferiority", level: 1 },
    { id: "section-4", title: "Oversocialization", level: 1 },
    
    // Core Arguments
    { id: "section-5", title: "The Power Process", level: 0 },
    { id: "section-6", title: "Surrogate Activities", level: 1 },
    { id: "section-7", title: "Autonomy", level: 1 },
    { id: "section-8", title: "Sources of Social Problems", level: 0 },
    
    // Technology and Society
    { id: "section-9", title: "Disruption of the Power Process", level: 0 },
    { id: "section-10", title: "How Some People Adjust", level: 1 },
    { id: "section-11", title: "The Motives of Scientists", level: 1 },
    { id: "section-12", title: "The Nature of Freedom", level: 0 },
    
    // Industrial System
    { id: "section-13", title: "Some Principles of History", level: 0 },
    { id: "section-14", title: "Industrial-Technological Society", level: 0 },
    { id: "section-15", title: "The 'Bad' Parts of Technology", level: 1 },
    { id: "section-16", title: "Technology is a More Powerful Social Force", level: 1 },
    
    // Future and Solutions
    { id: "section-17", title: "The Restriction of Freedom", level: 0 },
    { id: "section-18", title: "Technology as a Social Institution", level: 0 },
    { id: "section-19", title: "Revolution Easier than Reform", level: 0 },
    { id: "section-20", title: "Control of Human Behavior", level: 0 },
    
    // Political Analysis
    { id: "section-21", title: "Human Race at a Crossroads", level: 0 },
    { id: "section-22", title: "Human Suffering", level: 0 },
    { id: "section-23", title: "The Future", level: 0 },
    { id: "section-24", title: "Strategy", level: 0 },
    { id: "section-25", title: "Two Kinds of Technology", level: 0 }
  ];
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, try to find the content by searching text
    if (!element) {
      const titleMap: { [key: string]: string } = {
        "section-1": "The Industrial Revolution and its consequences have been a disaster for the human race",
        "section-2": "Almost everyone will agree that we live in a deeply troubled society",
        "section-3": "By \"feelings of inferiority\" we mean not only inferiority feelings in the strict sense",
        "section-4": "Moreover the thought and the behavior of the oversocialized person are more restricted",
        "section-5": "Human beings have a need (probably based in biology) for something that we will call the \"power process.\"",
        "section-6": "We use the term \"surrogate activity\" to designate an activity that is directed toward an artificial goal",
        "section-7": "Autonomy as a part of the power process may not be necessary for every individual",
        "section-8": "We attribute the social and psychological problems of modern society to the fact that that society",
        "section-9": "We divide human drives into three groups: (1) those drives that can be satisfied",
        "section-10": "Among the abnormal conditions present in modern industrial society are excessive density",
        "section-11": "Science and technology provide the most important examples of surrogate activities",
        "section-12": "We are going to argue that industrial-technological society cannot be reformed",
        "section-13": "Think of history as being the sum of two components: an erratic component",
        "section-14": "Of the three groups we have defined, disruption of the power process",
        "section-15": "The foregoing principles help to show how hopelessly difficult it would be to reform",
        "section-16": "As explained in paragraphs 65-67, 70-73, modern man is strapped down",
        "section-17": "Imagine a society that subjects people to conditions that make them",
        "section-18": "Technology advances with great rapidity and threatens freedom at many different points",
        "section-19": "We suggest that the obsession of many people (especially scientists and engineers)",
        "section-20": "Human behavior has a largely biological basis. Most psychologists",
        "section-21": "The industrial-technological system may survive or it may break down",
        "section-22": "The degree of personal freedom that exists in a society is determined more",
        "section-23": "Consider the hypothetical case of a man who can have anything he wants",
        "section-24": "The leftist is oriented toward large-scale collectivism",
        "section-25": "Throughout this article we've made imprecise statements"
      };
      
      const searchText = titleMap[id];
      console.log(`Searching for text: ${searchText}`);
      
      if (searchText) {
        // Find all elements containing this text in the document content area
        const contentArea = document.querySelector('[data-document-content]');
        if (contentArea) {
          const allElements = contentArea.querySelectorAll('h1, h2, h3, h4, h5, h6, p');
          for (let i = 0; i < allElements.length; i++) {
            const el = allElements[i];
            const textContent = el.textContent || '';
            
            // Skip table of contents sections - look for actual lecture content
            // We want to skip the TOC entries and find the actual lecture headings/content
            if (textContent.includes(searchText) && 
                !textContent.includes('Table of Contents') && 
                !el.closest('.table-of-contents') &&
                // Skip short entries that are likely table of contents
                textContent.length > 100) {
              element = el as HTMLElement;
              console.log(`Found element by text search: ${el.tagName} - ${textContent.substring(0, 50)}...`);
              break;
            }
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id || 'no-id'}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      setTimeout(() => {
        element.style.backgroundColor = '';
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-160px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
