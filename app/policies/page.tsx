"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Search, ChevronRight, BookOpen, Calendar, Users, FileText } from "lucide-react"

const POLICIES = [
  {
    id: 1,
    title: "Academic Calendar",
    category: "Academic",
    description: "Important dates and deadlines for the academic year",
    icon: Calendar,
    updated: "2024-09-15",
  },
  {
    id: 2,
    title: "Student Code of Conduct",
    category: "Student Life",
    description: "Rights, responsibilities, and conduct expectations",
    icon: Users,
    updated: "2024-08-20",
  },
  {
    id: 3,
    title: "Attendance Policy",
    category: "Academic",
    description: "Class attendance requirements and absence procedures",
    icon: FileText,
    updated: "2024-07-10",
  },
  {
    id: 4,
    title: "Grading Standards",
    category: "Academic",
    description: "Grade calculation, scales, and academic performance",
    icon: BookOpen,
    updated: "2024-06-05",
  },
  {
    id: 5,
    title: "Housing Regulations",
    category: "Student Life",
    description: "Residential life policies and housing guidelines",
    icon: FileText,
    updated: "2024-05-12",
  },
  {
    id: 6,
    title: "Financial Aid Guidelines",
    category: "Financial",
    description: "Aid eligibility, application process, and requirements",
    icon: BookOpen,
    updated: "2024-04-18",
  },
]

export default function PoliciesPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = ["Academic", "Student Life", "Financial"]

  const filtered = POLICIES.filter((policy) => {
    const matchesSearch =
      policy.title.toLowerCase().includes(search.toLowerCase()) ||
      policy.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !selectedCategory || policy.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="text-primary hover:text-primary/80 text-sm mb-4 block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Campus Policies</h1>
          <p className="text-muted-foreground">Browse and search all campus policies and procedures</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search policies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-input text-foreground border-border"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant={selectedCategory === null ? "default" : "outline"}
              className={selectedCategory === null ? "bg-primary text-primary-foreground" : ""}
            >
              All Categories
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                variant={selectedCategory === cat ? "default" : "outline"}
                className={selectedCategory === cat ? "bg-primary text-primary-foreground" : ""}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Policies Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((policy) => {
            const IconComponent = policy.icon
            return (
              <Card key={policy.id} className="border-border hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <IconComponent className="w-8 h-8 text-primary" />
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                      {policy.category}
                    </span>
                  </div>
                  <CardTitle>{policy.title}</CardTitle>
                  <CardDescription>{policy.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Updated {new Date(policy.updated).toLocaleDateString()}
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No policies found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
