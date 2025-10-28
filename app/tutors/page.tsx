"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Search, Mail, Phone, Users } from "lucide-react"

export default function TutorsPage() {
  const tutors = [
    {
      id: 1,
      firstName: "Pierre",
      lastName: "Martin",
      email: "pierre.martin@ecole.fr",
      phone: "01 23 45 67 89",
      department: "Informatique",
      studentsCount: 8,
      specialties: ["Développement Web", "Data Science"],
    },
    {
      id: 2,
      firstName: "Marie",
      lastName: "Dubois",
      email: "marie.dubois@ecole.fr",
      phone: "01 34 56 78 90",
      department: "Marketing",
      studentsCount: 6,
      specialties: ["Marketing Digital", "Communication"],
    },
    {
      id: 3,
      firstName: "Jean",
      lastName: "Leroy",
      email: "jean.leroy@ecole.fr",
      phone: "01 45 67 89 01",
      department: "Finance",
      studentsCount: 4,
      specialties: ["Comptabilité", "Gestion"],
    },
  ]

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tuteurs</h1>
            <p className="text-muted-foreground">Gérez l'équipe pédagogique</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un tuteur
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher un tuteur..." className="pl-8" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tutors.map((tutor) => (
            <Card key={tutor.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`/placeholder-avatar-${tutor.id}.jpg`} />
                    <AvatarFallback>
                      {tutor.firstName[0]}
                      {tutor.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      {tutor.firstName} {tutor.lastName}
                    </CardTitle>
                    <CardDescription>{tutor.department}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{tutor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{tutor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{tutor.studentsCount} étudiants</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Spécialités :</p>
                  <div className="flex flex-wrap gap-1">
                    {tutor.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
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
