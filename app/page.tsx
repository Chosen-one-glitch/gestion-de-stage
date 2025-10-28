"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { Users, Briefcase, FileText, CheckCircle, Calendar, Plus, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Bonjour"
    if (hour < 18) return "Bon après-midi"
    return "Bonsoir"
  }

  const getRoleStats = () => {
    switch (user?.role) {
      case "admin":
        return [
          { title: "Étudiants actifs", value: "156", icon: Users, color: "text-blue-600" },
          { title: "Stages en cours", value: "89", icon: Briefcase, color: "text-green-600" },
          { title: "Tuteurs", value: "24", icon: Users, color: "text-purple-600" },
          { title: "En attente validation", value: "12", icon: CheckCircle, color: "text-orange-600" },
        ]
      case "tutor":
        return [
          { title: "Mes étudiants", value: "8", icon: Users, color: "text-blue-600" },
          { title: "Stages supervisés", value: "8", icon: Briefcase, color: "text-green-600" },
          { title: "Rapports à valider", value: "3", icon: FileText, color: "text-orange-600" },
          { title: "Visites planifiées", value: "5", icon: Calendar, color: "text-purple-600" },
        ]
      case "student":
        return [
          { title: "Mon stage", value: "En cours", icon: Briefcase, color: "text-green-600" },
          { title: "Rapports soumis", value: "2", icon: FileText, color: "text-blue-600" },
          { title: "Jours restants", value: "45", icon: Calendar, color: "text-orange-600" },
          { title: "Évaluations", value: "1", icon: CheckCircle, color: "text-purple-600" },
        ]
      default:
        return []
    }
  }

  const getQuickActions = () => {
    switch (user?.role) {
      case "admin":
        return [
          { title: "Ajouter un étudiant", href: "/students", icon: Plus },
          { title: "Créer un stage", href: "/internships", icon: Plus },
          { title: "Valider les rapports", href: "/validation", icon: CheckCircle },
        ]
      case "tutor":
        return [
          { title: "Voir mes étudiants", href: "/students", icon: Users },
          { title: "Valider les rapports", href: "/validation", icon: CheckCircle },
          { title: "Planifier une visite", href: "/internships", icon: Calendar },
        ]
      case "student":
        return [
          { title: "Mon stage", href: "/internships", icon: Briefcase },
          { title: "Soumettre un rapport", href: "/files", icon: FileText },
          { title: "Voir mes évaluations", href: "/validation", icon: CheckCircle },
        ]
      default:
        return []
    }
  }

  const stats = getRoleStats()
  const quickActions = getQuickActions()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* En-tête de bienvenue */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {getWelcomeMessage()}, {user?.firstName} !
            </h1>
            <p className="text-muted-foreground">Voici un aperçu de votre tableau de bord</p>
          </div>
          <Badge variant="secondary" className="text-sm">
            {user?.role === "admin" && "Administrateur"}
            {user?.role === "tutor" && "Tuteur"}
            {user?.role === "student" && "Étudiant"}
          </Badge>
        </div>

        {/* Statistiques */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Actions rapides */}
          <Card>
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
              <CardDescription>Accédez rapidement aux fonctionnalités principales</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => (
                <Button key={index} variant="outline" className="w-full justify-between" asChild>
                  <Link href={action.href}>
                    <div className="flex items-center gap-2">
                      <action.icon className="h-4 w-4" />
                      {action.title}
                    </div>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Activité récente */}
          <Card>
            <CardHeader>
              <CardTitle>Activité récente</CardTitle>
              <CardDescription>Dernières actions sur la plateforme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Nouveau rapport soumis</p>
                  <p className="text-xs text-muted-foreground">Il y a 2 heures</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Étudiant ajouté</p>
                  <p className="text-xs text-muted-foreground">Il y a 4 heures</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Validation en attente</p>
                  <p className="text-xs text-muted-foreground">Il y a 1 jour</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
