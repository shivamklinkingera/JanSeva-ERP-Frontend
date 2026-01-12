'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, CheckCircle, Hospital, ArrowLeft } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleResetPassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.1),transparent_50%)]" />
      
      <div className="relative w-full max-w-md">
        <Link href="/" className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>
        
        <Card className="w-full bg-white/80 backdrop-blur-sm border-0 shadow-2xl relative z-10">
          <CardHeader className="text-center pb-8">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600">
                <Hospital className="h-7 w-7 text-white" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                JanSeva ERM
              </span>
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              Reset Password
            </CardTitle>
            <p className="text-gray-600">Enter your email to receive a recovery link</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {success ? (
              <div className="text-center space-y-6">
                <div className="flex items-center justify-center gap-3 p-4 text-green-700 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="h-5 w-5" />
                  <span>Recovery link sent! Check your email.</span>
                </div>
                <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
                  Back to Login
                </Link>
              </div>
            ) : (
              <>
                <form onSubmit={handleResetPassword} className="space-y-6">
                  {error && (
                    <div className="flex items-center gap-3 p-4 text-red-700 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle className="h-5 w-5" />
                      <span>{error}</span>
                    </div>
                  )}
                  
                  <div>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="Email Address" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  
                  <Button 
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300" 
                    type="submit" 
                    disabled={loading}
                  >
                    {loading ? 'Sending Link...' : 'Send Recovery Link'}
                  </Button>
                </form>
                
                <div className="text-center space-y-4">
                  <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                    Back to Login
                  </Link>
                  <div>
                    <span className="text-gray-600">Don't have an account? </span>
                    <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-semibold">
                      Sign up
                    </Link>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}