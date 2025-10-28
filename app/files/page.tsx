"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import { Plus, Search, FileText, Download, Eye, Calendar } from "lucide-react"

export default function FilesPage() {
  const { user } = useAuth()

  const files = [
    {
      id: 1,
      name: "Rapport de stage - Semaine 1",
      type: "Rapport",
      student: "Sophie Bernard",
      uploadDate: "2024-01-15",
      status: "Validé",
      size: "2.4 MB",
    },
    {
      id: 2,
      name: "Fiche d'évaluation entreprise",
      type: "Évaluation",
      student: "Lucas Dupont",
      uploadDate: "2024-01-14",
      status: "En attente",
      size: "1.8 MB",
    },
    {
      id: 3,
      name: "Convention de stage",
      type: "Document officiel",
      student: "Emma Rousseau",
      uploadDate: "2024-01-13",
      status: "Signé",
      size: "856 KB",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Validé":
        return "default"
      case "Signé":
        return "default"
      case "En attente":
        return "outline"
      case "Refusé":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getFileIcon = (type: string) => {
    return FileText
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {user?.role === "student" ? "Mes Fichiers" : "Gestion des Fichiers"}
            </h1>
            <p className="text-muted-foreground">
              {user?.role === "student" ? "Gérez vos documents de stage" : "Consultez et validez les documents"}
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            {user?.role === "student" ? "Télécharger un fichier" : "Ajouter un document"}
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher un fichier..." className="pl-8" />
          </div>
        </div>

        <div className="space-y-4">
          {files
            .filter((file) => (user?.role === "student" ? file.student === `${user.firstName} ${user.lastName}` : true))
            .map((file) => {
              const FileIcon = getFileIcon(file.type)
              return (
                <Card key={file.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-muted rounded-lg">
                          <FileIcon className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-medium">{file.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{file.type}</span>
                            <span>{file.size}</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(file.uploadDate).toLocaleDateString("fr-FR")}
                            </div>
                            {user?.role !== "student" && <span>Par {file.student}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={getStatusColor(file.status)}>{file.status}</Badge>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Télécharger
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
        </div>
      </div>
    </DashboardLayout>
  )
}
