"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { Search, CheckCircle, X, Clock, FileText, Star } from "lucide-react"

export default function ValidationPage() {
  const { user } = useAuth()

  const pendingValidations = [
    {
      id: 1,
      type: "Rapport de stage",
      student: "Sophie Bernard",
      internship: "Développement Web - TechCorp",
      submittedDate: "2024-01-15",
      priority: "Normale",
    },
    {
      id: 2,
      type: "Fiche d'évaluation",
      student: "Lucas Dupont",
      internship: "Marketing Digital - CreativeAgency",
      submittedDate: "2024-01-14",
      priority: "Urgente",
    },
  ]

  const completedValidations = [
    {
      id: 3,
      type: "Convention de stage",
      student: "Emma Rousseau",
      internship: "Data Science - DataLab",
      validatedDate: "2024-01-13",
      status: "Validé",
      grade: "16/20",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgente":
        return "destructive"
      case "Normale":
        return "default"
      case "Faible":
        return "secondary"
      default:
        return "secondary"
    }
  }

  return (
    <DashboardLayout allowedRoles={["admin", "tutor", "student"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {user?.role === "student" ? "Mes Évaluations" : "Validation"}
            </h1>
            <p className="text-muted-foreground">
              {user?.role === "student" ? "Consultez vos évaluations et notes" : "Validez les documents et évaluations"}
            </p>
          </div>
        </div>

        {user?.role !== "student" && (
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher..." className="pl-8" />
            </div>
          </div>
        )}

        {user?.role === "student" ? (
          // Vue étudiant - Ses évaluations
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Mes évaluations</h2>
            {completedValidations.map((validation) => (
              <Card key={validation.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-medium">{validation.type}</h3>
                        <p className="text-sm text-muted-foreground">{validation.internship}</p>
                        <p className="text-sm text-muted-foreground">
                          Validé le {new Date(validation.validatedDate).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="font-medium">{validation.grade}</span>
                        </div>
                      </div>
                      <Badge variant="default">{validation.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          // Vue tuteur/admin - Validations à faire
          <Tabs defaultValue="pending" className="space-y-4">
            <TabsList>
              <TabsTrigger value="pending">En attente ({pendingValidations.length})</TabsTrigger>
              <TabsTrigger value="completed">Terminées ({completedValidations.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              {pendingValidations.map((validation) => (
                <Card key={validation.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Clock className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-medium">{validation.type}</h3>
                          <p className="text-sm text-muted-foreground">Par {validation.student}</p>
                          <p className="text-sm text-muted-foreground">{validation.internship}</p>
                          <p className="text-sm text-muted-foreground">
                            Soumis le {new Date(validation.submittedDate).toLocaleDateString("fr-FR")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={getPriorityColor(validation.priority)}>{validation.priority}</Badge>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <FileText className="h-4 w-4 mr-1" />
                            Consulter
                          </Button>
                          <Button variant="default" size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Valider
                          </Button>
                          <Button variant="outline" size="sm">
                            <X className="h-4 w-4 mr-1" />
                            Refuser
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedValidations.map((validation) => (
                <Card key={validation.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-medium">{validation.type}</h3>
                          <p className="text-sm text-muted-foreground">Par {validation.student}</p>
                          <p className="text-sm text-muted-foreground">{validation.internship}</p>
                          <p className="text-sm text-muted-foreground">
                            Validé le {new Date(validation.validatedDate).toLocaleDateString("fr-FR")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="font-medium">{validation.grade}</span>
                          </div>
                        </div>
                        <Badge variant="default">{validation.status}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </DashboardLayout>
  )
}
