import React, { useState, useEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Switch } from '@/components/ui/switch';
import { Plus, Minus, Moon, Sun } from 'lucide-react';

const FAQSection = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const faqs = [
    {
      id: 'item-1',
      question: 'Q1. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Sit mauris ante sed ullamcorper adipiscing. Cras tortor nunc sed risus sit dictum gravida nunc facilisis. Vulputate sit risus ornare integer ut faucibus posuere. Fringilla eros pulvinar lectus arcu adipiscing nunc. At posuere faucibus urna mattis ipsum velit augue penatibus elementum. Interdum sagittis mi lorem vitae dolor. In diam pulvinar leo elit massa varius aliquam eget. Ut proin urna in sit sodales. Fermentum viverra nisl pellentesque tortor fermentum proin justo purus mollis. Lorem ultrices integer nulla nulla enim amet scelerisque porta eu. Orci dictumst integer auctor turpis venenatis.'
    },
    {
      id: 'item-2',
      question: 'Q2. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Velit a aliquet semper et cursus. Porttitor lectus sit eu sit vel quis arcu. Elit varius arcu eget diam egestas fusce magnis. Ut suspendisse scelerisque pulvinar proin. Ornare tristique ac ultricies posuere dolor massa faucibus viverra augue. Ornare interdum accumsan orci porta quis nunc venenatis. Nunc est at amet habitant enim a.'
    },
    {
      id: 'item-3',
      question: 'Q3. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Velit a aliquet semper et cursus. Porttitor lectus sit eu sit vel quis arcu. Elit varius arcu eget diam egestas fusce magnis. Ut suspendisse scelerisque pulvinar proin. Ornare tristique ac ultricies posuere dolor massa faucibus viverra augue. Ornare interdum accumsan orci porta quis nunc venenatis. Nunc est at amet habitant enim a. ncfcndjkcnksnooaecmkldnklco cndkjncac akj va.'
    },
    {
      id: 'item-4',
      question: 'Q4. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Enim ut justo quis lobortis arcu facilisis. Eu dictum lacinia leo massa sit eget id. At consequat molestie lorem integer adipiscing elementum eros dolor. Sit est aliquam diam nunc gravida massa nibh risus. Turpis lectus scelerisque amet velit rhoncus metus morbi. Gravida rutrum pellentesque lectus turpis nullam morbi nisl amet vel.'
    },
    {
      id: 'item-5',
      question: 'Q5. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Enim ut justo quis lobortis arcu facilisis. Eu dictum lacinia leo massa sit eget id. At consequat molestie lorem integer adipiscing elementum eros dolor. Sit est aliquam diam nunc gravida massa nibh risus. Turpis lectus scelerisque amet velit rhoncus metus morbi. Gravida rutrum pellentesque lectus turpis nullam morbi nisl amet vel.'
    }
  ];

  return (
    <section className="w-full min-h-screen bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Dark Mode Toggle */}
        <div className="flex justify-end mb-8">
          <div className="flex items-center space-x-3 p-3 rounded-lg   transition-colors duration-300">
            <Sun className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600 dark:text-gray-400" />
            <Switch
              checked={isDarkMode}
              onCheckedChange={setIsDarkMode}
              className="data-[state=checked]:bg-purple-600 scale-125 sm:scale-150 cursor-pointer"
            />
            <Moon className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600 dark:text-gray-400" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12 text-[#8826c8] dark:text-[#2FC1FF] transition-colors duration-300">
          Frequently asked questions
        </h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem 
              key={faq.id} 
              value={faq.id} 
              className="border-b border-gray-200 dark:border-gray-700 transition-colors duration-300"
            >
              <AccordionTrigger className="text-left py-4 sm:py-5 lg:py-6 hover:no-underline !cursor-pointer [&>svg]:hidden [&[data-state=open]>div>svg:first-child]:hidden [&[data-state=closed]>div>svg:last-child]:hidden">
                <span className="text-base sm:text-lg lg:text-2xl font-bold text-black dark:text-white flex-1 pr-2 transition-colors duration-300">
                  {faq.question}
                </span>
                <div className="ml-2 sm:ml-3 lg:ml-4 transition-transform duration-200 flex-shrink-0">
                  <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-black dark:text-white stroke-[3] transition-colors duration-300" />
                  <Minus className="h-4 w-4 sm:h-5 sm:w-5 text-black dark:text-white stroke-[3] transition-colors duration-300" />
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base lg:text-lg pb-4 sm:pb-5 lg:pb-6 text-black dark:text-gray-300 pr-6 sm:pr-8 lg:pr-10 transition-colors duration-300">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;