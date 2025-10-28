"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Search, Mail, Phone, GraduationCap } from "lucide-react"

export default function StudentsPage() {
  const students = [
    {
      id: 1,
      firstName: "Sophie",
      lastName: "Bernard",
      email: "sophie.bernard@ecole.fr",
      phone: "06 12 34 56 78",
      promotion: "2024",
      internship: "Développement Web - TechCorp",
      status: "En stage",
    },
    {
      id: 2,
      firstName: "Lucas",
      lastName: "Dupont",
      email: "lucas.dupont@ecole.fr",
      phone: "06 23 45 67 89",
      promotion: "2024",
      internship: "Marketing Digital - CreativeAgency",
      status: "Stage terminé",
    },
    {
      id: 3,
      firstName: "Emma",
      lastName: "Rousseau",
      email: "emma.rousseau@ecole.fr",
      phone: "06 34 56 78 90",
      promotion: "2024",
      internship: "Data Science - DataLab",
      status: "En recherche",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En stage":
        return "default"
      case "Stage terminé":
        return "secondary"
      case "En recherche":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <DashboardLayout allowedRoles={["admin", "tutor"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Étudiants</h1>
            <p className="text-muted-foreground">Gérez et suivez tous les étudiants</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un étudiant
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher un étudiant..." className="pl-8" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <Card key={student.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`/placeholder-avatar-${student.id}.jpg`} />
                    <AvatarFallback>
                      {student.firstName[0]}
                      {student.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      {student.firstName} {student.lastName}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <GraduationCap className="h-4 w-4" />
                      Promotion {student.promotion}
                    </CardDescription>
                  </div>
                  <Badge variant={getStatusColor(student.status)}>{student.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{student.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{student.phone}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Stage : </span>
                    <span className="font-medium">{student.internship}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="default" size="sm" className="flex-1">
                    Voir profil
                  </Button>
                  <Button variant="outline" size="sm">
                    Modifier
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
