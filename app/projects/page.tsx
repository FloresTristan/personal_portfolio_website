"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  html_url: string;
  language: string | null; // ✅ add language field
}

const ITEMS_PER_PAGE = 10;

export default function AllProjectsPage() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch("https://api.github.com/users/FloresTristan/repos")
      .then((res) => res.json())
      .then((data) => {
        setRepos(data);
        setCurrentPage(1);
      });
  }, []);

  const totalPages = Math.ceil(repos.length / ITEMS_PER_PAGE);
  const paginatedRepos = repos.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <motion.main
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto p-5"
    >
      <div className="flex justify-center mb-6">
        <h1 className="text-3xl font-bold text-center">
          All Project Repos
        </h1>
      </div>

      <div className="overflow-x-auto">
        <motion.table
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="table w-full table-zebra"
        >
          <thead>
            <tr>
              <th>Name</th>
              <th className="min-w-[200px]">Description</th>
              <th>Language</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRepos.map((repo) => (
              <motion.tr key={repo.id} className="hover">
                <td className="font-bold break-words">{repo.name}</td>
                <td className="whitespace-pre-wrap break-words">
                  {repo.description || "No description"}
                </td>
                <td>
                  {repo.language ? (
                    <span className="badge badge-secondary">{repo.language}</span>
                  ) : (
                    <span className="badge badge-ghost">Unknown</span>
                  )}
                </td>
                <td>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    View Repo
                  </a>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <div className="join">
            <button
              className="join-item btn btn-sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              «
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`join-item btn btn-sm ${
                  page === currentPage ? "btn-active" : ""
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button
              className="join-item btn btn-sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              »
            </button>
          </div>
        </div>
      )}
    </motion.main>
  );
}
