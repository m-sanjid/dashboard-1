"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Activity,
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  CreditCard,
  FileText,
  Globe,
  LayoutDashboard,
  Mail,
  Plus,
  Search,
  Settings,
  Trash,
  User,
  AlertCircle
} from 'lucide-react'

const UIKitPage = () => {
  return (
    <div className="container mx-auto py-10 space-y-16">

      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">UI Design System</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          A collection of reusable components built with Radix UI and Tailwind CSS.
        </p>
      </div>

      <div className="grid gap-16">

        {/* Color Palette (Implicitly shown via components, but could be explicit) */}

        {/* Buttons Section */}
        <section className="space-y-6">
          <div className="border-b pb-2">
            <h2 className="text-2xl font-semibold tracking-tight">Buttons</h2>
            <p className="text-sm text-muted-foreground">Various button styles for different actions.</p>
          </div>

          <div className="grid gap-8">
            {/* Standard Variants */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Variants</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Sizes</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button size="xs" variant="primary">Extra Small</Button>
                <Button size="sm" variant="primary">Small</Button>
                <Button size="md" variant="primary">Medium</Button>
                <Button size="lg" variant="primary">Large</Button>
              </div>
            </div>

            {/* With Icons */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">With Icons</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">
                  <Mail className="size-4 mr-2" />
                  Email Login
                </Button>
                <Button variant="secondary">
                  Next Step
                  <ArrowRight className="size-4 ml-2" />
                </Button>
                <Button variant="outline" size="icon">
                  <Plus className="size-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash className="size-4 text-destructive" />
                </Button>
                <Button variant="primary" className="rounded-full">
                  <Plus className="size-4 mr-2" />
                  New Project
                </Button>
              </div>
            </div>

            {/* States */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">States</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button disabled variant="primary">Disabled</Button>
                <Button disabled variant="secondary">Disabled</Button>
                <Button disabled variant="outline">Disabled</Button>
              </div>
            </div>

          </div>
        </section>

        {/* Inputs Section */}
        <section className="space-y-6">
          <div className="border-b pb-2">
            <h2 className="text-2xl font-semibold tracking-tight">Inputs</h2>
            <p className="text-sm text-muted-foreground">Form controls for user input.</p>
          </div>

          <div className="grid gap-6 max-w-md">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email Address</label>
              <Input type="email" placeholder="name@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Search</label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-8" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">File Input</label>
              <Input type="file" />
            </div>
          </div>
        </section>

        {/* Badges Section */}
        <section className="space-y-6">
          <div className="border-b pb-2">
            <h2 className="text-2xl font-semibold tracking-tight">Badges</h2>
            <p className="text-sm text-muted-foreground">Status indicators and labels.</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="info">Info</Badge>
          </div>
          <div className="flex flex-wrap gap-4">
            <Badge variant="primary" shape="circle">Circle</Badge>
            <Badge variant="success" appearance="light">Light Success</Badge>
            <Badge variant="warning" appearance="outline">Outline Warning</Badge>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="space-y-6">
          <div className="border-b pb-2">
            <h2 className="text-2xl font-semibold tracking-tight">Alerts</h2>
            <p className="text-sm text-muted-foreground">Callout messages for user attention.</p>
          </div>

          <div className="grid gap-4 max-w-2xl">
            <Alert>
              <FileText className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                You can add components to your app using the cli.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Your session has expired. Please log in again.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-6">
          <div className="border-b pb-2">
            <h2 className="text-2xl font-semibold tracking-tight">Cards</h2>
            <p className="text-sm text-muted-foreground">Containers for grouped content.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>You have 3 unread messages.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex items-center space-x-4 rounded-md border p-4">
                  <Activity className="h-4 w-4" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Push Notifications
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Send notifications to device.
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  <Check className="mr-2 h-4 w-4" /> Mark all as read
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Create Project</CardTitle>
                <CardDescription>Deploy your new project in one-click.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid w-full items-center gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-sm font-semibold">Name</label>
                    <Input id="name" placeholder="Name of your project" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Cancel</Button>
                <Button>Deploy</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

      </div>
    </div>
  )
}

export default UIKitPage