'use client';

import React, { useState, useMemo, useEffect } from 'react';
import QuestionCard from '@/components/QuestionCard';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
// DISABLED: Ad components
// import { HeaderAd, InContentAd, SidebarAd } from '@/components/AdSense';
// import BuyMeCoffeeButton from '@/components/BuyMeCoffeeButton'; // TODO: Enable later
import questionsData from '../../data/questions.json';
import { QuestionsData } from '@/types/question';
import { questionHasCategory } from '@/lib/categoryUtils';
import { siteConfig } from '@/config/site';

const data = questionsData as QuestionsData;

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 20;

  // Filter questions based on search and category
  const filteredQuestions = useMemo(() => {
    let filtered = data.questions;

    // Filter by category (match if ANY category matches)
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((q) => questionHasCategory(q, selectedCategory));
    }

    // Filter by search query
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      const numericQuery = parseInt(searchQuery, 10);
      filtered = filtered.filter(
        (q) =>
          (!isNaN(numericQuery) && q.id === numericQuery) ||
          q.question.toLowerCase().includes(lowerQuery) ||
          q.categories.some((cat) => cat.toLowerCase().includes(lowerQuery)) ||
          q.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  // Paginate questions
  const totalPages = Math.ceil(filteredQuestions.length / questionsPerPage);
  const startIndex = (currentPage - 1) * questionsPerPage;
  const paginatedQuestions = filteredQuestions.slice(
    startIndex,
    startIndex + questionsPerPage
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  // Generate WebSite Schema for SEO
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "description": siteConfig.description,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${siteConfig.url}/?search={search_term_string}`,
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
      "url": siteConfig.url
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = (position: 'top' | 'bottom' = 'bottom') => {
    if (totalPages <= 1) return null;
    return (
      <div className={position === 'top' ? 'mb-6' : 'mt-8'}>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Page {currentPage} of {totalPages}
          </p>
          <nav className="inline-flex rounded-md shadow-sm -space-x-px">
            <button
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                handleScrollToTop();
              }}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => {
                    setCurrentPage(pageNum);
                    handleScrollToTop();
                  }}
                  className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                    currentPage === pageNum
                      ? 'z-10 bg-primary-600 border-primary-600 text-white'
                      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                handleScrollToTop();
              }}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-4 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </nav>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Flutter Interview Questions
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 mb-6">
            {data.metadata.totalQuestions}+ Questions to Ace Your Flutter Developer Interview
          </p>
          <p className="text-lg text-primary-200 max-w-3xl">
            Comprehensive collection covering Dart basics, state management (GetX, BLoC, Riverpod),
            architecture patterns, widgets, testing, performance optimization, and more.
          </p>
        </div>
      </div>

      {/* DISABLED: Ad Placement - Header */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeaderAd />
      </div> */}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Sidebar - Category Filter */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <CategoryFilter
                categories={data.categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <div className="mb-6">
              <SearchBar
                onSearch={setSearchQuery}
                placeholder="Search by keyword, category, tag, or question number..."
              />
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredQuestions.length} question{filteredQuestions.length !== 1 ? 's' : ''}
                {searchQuery && ` for "${searchQuery}"`}
              </p>
            </div>

            {/* Top Pagination */}
            {renderPagination('top')}

            {/* Questions Grid */}
            {paginatedQuestions.length > 0 ? (
              <div className="space-y-4">
                {paginatedQuestions.map((question, index) => (
                  <div key={question.id}>
                    <QuestionCard question={question} />

                    {/* DISABLED: In-content Ad every 7 questions */}
                    {/* {(index + 1) % 7 === 0 && index !== paginatedQuestions.length - 1 && (
                      <div className="my-8">
                        <InContentAd />
                      </div>
                    )} */}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No questions found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* Bottom Pagination */}
            {renderPagination('bottom')}
          </div>

          {/* DISABLED: Right Sidebar - Sticky Ad (Desktop Only) */}
          {/* <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24">
              <SidebarAd />
            </div>
          </aside> */}
        </div>
      </div>

      {/* Contact Section */}
      {siteConfig.author.linkedin && (
        <div className="bg-primary-600 text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">
                Have Questions or Feedback?
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                Connect with me on LinkedIn for queries, suggestions, or to support this project. If you attend an interview and encounter questions not covered here, please share them on LinkedIn so I can add them and keep this resource up-to-date for everyone!
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
                <a
                  href={siteConfig.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  Connect on LinkedIn
                </a>

                {siteConfig.author.bmcUsername && (
                  <a
                    href={`https://www.buymeacoffee.com/${siteConfig.author.bmcUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFDD00] text-black rounded-lg font-semibold hover:bg-[#FFED4E] transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
                  >
                    Buy me a coffee
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
