// app/dashboard/(admin)/settings/_components/PrivacySettings.tsx
'use client'

import { useState } from 'react'
import { useGdprConsent } from '@/hooks/useGdprConsent'
import { useAuth } from '@/hooks/useAuth'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Download,
  Trash2,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle
} from 'lucide-react'
import { toast } from 'sonner'

export function PrivacySettings() {
  const { user } = useAuth()
  const { consent, saveConsent, withdrawConsent, isAllowed } = useGdprConsent()
  const [exporting, setExporting] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteReason, setDeleteReason] = useState('')
  const [confirmText, setConfirmText] = useState('')

  const supabase = createClient()

  const handleExportData = async () => {
    setExporting(true)
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError) {
        throw new Error('Failed to get session: ' + sessionError.message)
      }
      
      if (!session) {
        throw new Error('Not authenticated. Please log in again.')
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/settings-export-data`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`
          }
        }
      )

      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}: Failed to export data`)
      }

      if (!data.download_url) {
        throw new Error('No download URL received from server')
      }

      const link = document.createElement('a')
      link.href = data.download_url
      link.download = `riznet-data-export-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      toast.success('Data exported successfully! Check your downloads folder.')
    } catch (error: any) {
      console.error('Export error:', error)
      toast.error(error.message || 'Failed to export data. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const handleRequestDeletion = async () => {
    if (confirmText !== 'DELETE MY ACCOUNT') {
      toast.error('Please type "DELETE MY ACCOUNT" exactly as shown to confirm')
      return
    }

    setDeleting(true)
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError) {
        throw new Error('Failed to get session: ' + sessionError.message)
      }
      
      if (!session) {
        throw new Error('Not authenticated. Please log in again.')
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/settings-delete-account`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`
          },
          body: JSON.stringify({ 
            action: 'request', 
            reason: deleteReason || null 
          })
        }
      )

      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}: Failed to request deletion`)
      }

      toast.success(data.message || 'Account deletion request submitted successfully')
      setShowDeleteConfirm(false)
      setConfirmText('')
      setDeleteReason('')
    } catch (error: any) {
      console.error('Deletion request error:', error)
      toast.error(error.message || 'Failed to request deletion. Please try again.')
    } finally {
      setDeleting(false)
    }
  }

  const handleWithdrawConsent = async () => {
    try {
      await withdrawConsent()
      toast.success('Consent withdrawn. Non-essential cookies and tracking disabled.')
    } catch (error: any) {
      console.error('Withdraw consent error:', error)
      toast.error(error.message || 'Failed to withdraw consent. Please try again.')
    }
  }

  const handleConsentChange = async (category: 'analytics' | 'marketing' | 'preferences', checked: boolean) => {
    try {
      await saveConsent({ ...consent, [category]: checked })
      toast.success(`${category.charAt(0).toUpperCase() + category.slice(1)} consent ${checked ? 'granted' : 'revoked'}`)
    } catch (error: any) {
      console.error('Consent change error:', error)
      toast.error(`Failed to update ${category} consent`)
    }
  }

  if (!user) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert>
            <XCircle className="h-4 w-4" />
            <AlertTitle>Not authenticated</AlertTitle>
            <AlertDescription>
              Please log in to manage your privacy settings.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Cookie Preferences
          </CardTitle>
          <CardDescription>
            Manage your cookie consent under GDPR Article 7. You can change these settings at any time.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Analytics</p>
                <p className="text-xs text-muted-foreground">Anonymous usage tracking to improve our service</p>
              </div>
              <Checkbox
                id="analytics"
                checked={isAllowed('analytics')}
                onCheckedChange={(checked) => handleConsentChange('analytics', !!checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Marketing</p>
                <p className="text-xs text-muted-foreground">Personalized ads and promotional content</p>
              </div>
              <Checkbox
                id="marketing"
                checked={isAllowed('marketing')}
                onCheckedChange={(checked) => handleConsentChange('marketing', !!checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Preferences</p>
                <p className="text-xs text-muted-foreground">Remember your settings (language, theme, region)</p>
              </div>
              <Checkbox
                id="preferences"
                checked={isAllowed('preferences')}
                onCheckedChange={(checked) => handleConsentChange('preferences', !!checked)}
              />
            </div>
          </div>
          <Button variant="outline" onClick={handleWithdrawConsent} className="w-full">
            Withdraw All Non-Essential Consent
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Your Data
          </CardTitle>
          <CardDescription>
            Download all data we have about you (GDPR Article 20 - Right to Data Portability).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="mb-4">
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle>What's included?</AlertTitle>
            <AlertDescription>
              Profile information, comments, reviews, service history, feedback, and consent records.
            </AlertDescription>
          </Alert>
          <Button 
            onClick={handleExportData} 
            disabled={exporting} 
            className="w-full"
          >
            {exporting ? (
              <>
                <Clock className="h-4 w-4 mr-2 animate-spin" />
                Preparing Export...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Download My Data (JSON)
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            You can request one export per 7 days. Download link expires in 24 hours.
          </p>
        </CardContent>
      </Card>

      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <Trash2 className="h-5 w-5" />
            Delete Account
          </CardTitle>
          <CardDescription>
            Permanently delete your account and all associated data (GDPR Article 17 - Right to be Forgotten).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!showDeleteConfirm ? (
            <Button
              variant="destructive"
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Request Account Deletion
            </Button>
          ) : (
            <div className="space-y-4">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Warning: This action is irreversible</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside text-xs space-y-1 mt-2">
                    <li>All your data will be permanently deleted</li>
                    <li>Comments, reviews, and service history will be removed</li>
                    <li>You have 30 days to cancel before deletion</li>
                    <li>After 30 days, recovery is impossible</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <label htmlFor="delete-reason" className="text-sm font-medium">
                  Reason for deletion (optional)
                </label>
                <select
                  id="delete-reason"
                  value={deleteReason}
                  onChange={(e) => setDeleteReason(e.target.value)}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select a reason...</option>
                  <option value="privacy">Privacy concerns</option>
                  <option value="not_using">No longer using the service</option>
                  <option value="duplicate">Have a duplicate account</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="confirm-text" className="text-sm font-medium">
                  Type <span className="font-mono font-bold text-destructive">DELETE MY ACCOUNT</span> to confirm
                </label>
                <input
                  id="confirm-text"
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="DELETE MY ACCOUNT"
                  autoComplete="off"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowDeleteConfirm(false)
                    setConfirmText('')
                    setDeleteReason('')
                  }}
                  className="flex-1"
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleRequestDeletion}
                  disabled={deleting || confirmText !== 'DELETE MY ACCOUNT'}
                  className="flex-1"
                >
                  {deleting ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Confirm Deletion
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}