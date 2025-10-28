"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import { Plus, Search, MapPin, Calendar, Building } from "lucide-react"

export default function InternshipsPage() {
  const { user } = useAuth()

  const internships = [
    {
      id: 1,
      title: "Développement Web",
      company: "TechCorp",
      location: "Paris",
      duration: "3 mois",
      status: "En cours",
      student: "Sophie Bernard",
      tutor: "Pierre Martin",
    },
    {
      id: 2,
      title: "Marketing Digital",
      company: "CreativeAgency",
      location: "Lyon",
      duration: "4 mois",
      status: "Terminé",
      student: "Lucas Dupont",
      tutor: "Marie Dubois",
    },
    {
      id: 3,
      title: "Data Science",
      company: "DataLab",
      location: "Toulouse",
      duration: "6 mois",
      status: "À venir",
      student: "Emma Rousseau",
      tutor: "Pierre Martin",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "default"
      case "Terminé":
        return "secondary"
      case "À venir":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {user?.role === "student" ? "Mon Stage" : "Gestion des Stages"}
            </h1>
            <p className="text-muted-foreground">
              {user?.role === "student" ? "Suivez votre progression de stage" : "Gérez et suivez tous les stages"}
            </p>
          </div>
          {(user?.role === "admin" || user?.role === "tutor") && (
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nouveau stage
            </Button>
          )}
        </div>

        {user?.role !== "student" && (
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher un stage..." className="pl-8" />
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {internships
            .filter((internship) =>
              user?.role === "student" ? internship.student === `${user.firstName} ${user.lastName}` : true,
            )
            .map((internship) => (
              <Card key={internship.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{internship.title}</CardTitle>
                    <Badge variant={getStatusColor(internship.status)}>{internship.status}</Badge>
                  </div>
                  <CardDescription className="flex items-center gap-1">
                    <Building className="h-4 w-4" />
                    {internship.company}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {internship.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Durée : {internship.duration}
                    </div>
                    {user?.role !== "student" && (
                      <>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Étudiant : </span>
                          <span className="font-medium">{internship.student}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Tuteur : </span>
                          <span className="font-medium">{internship.tutor}</span>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="default" size="sm" className="flex-1">
                      Voir détails
                    </Button>
                    {user?.role === "admin" && (
                      <Button variant="outline" size="sm">
                        Modifier
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
