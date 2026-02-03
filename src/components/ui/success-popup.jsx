'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, X, Clock, User, Calendar, CreditCard, FileText, Stethoscope, TestTube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function SuccessPopup({ 
  isOpen, 
  onClose, 
  type = 'appointment', 
  data = {},
  autoClose = true,
  duration = 5000 
}) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      if (autoClose) {
        const timer = setTimeout(() => {
          handleClose()
        }, duration)
        return () => clearTimeout(timer)
      }
    }
  }, [isOpen, autoClose, duration])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => onClose?.(), 300)
  }

  if (!isOpen) return null

  const getPopupContent = () => {
    switch (type) {
      case 'appointment':
        return {
          icon: <Calendar className="h-12 w-12 text-green-500" />,
          title: 'Appointment Booked Successfully!',
          subtitle: 'Patient has been added to the queue',
          details: [
            { label: 'Queue Number', value: `#${data.queueNumber}`, icon: <Clock className="h-4 w-4" /> },
            { label: 'Patient', value: data.patientName, icon: <User className="h-4 w-4" /> },
            { label: 'Doctor', value: data.doctorName, icon: <Stethoscope className="h-4 w-4" /> },
            { label: 'Date & Time', value: `${data.date} at ${data.time}`, icon: <Calendar className="h-4 w-4" /> },
            { label: 'Consultation Fee', value: `₹${data.fee}`, icon: <CreditCard className="h-4 w-4" /> }
          ],
          actions: [
            { label: 'View Queue', variant: 'outline', action: () => data.onViewQueue?.() },
            { label: 'Print Receipt', variant: 'default', action: () => data.onPrintReceipt?.() }
          ]
        }

      case 'checkin':
        return {
          icon: <CheckCircle className="h-12 w-12 text-blue-500" />,
          title: 'Patient Checked In Successfully!',
          subtitle: 'Patient is now in the waiting queue',
          details: [
            { label: 'Patient', value: data.patientName, icon: <User className="h-4 w-4" /> },
            { label: 'Queue Position', value: `#${data.queueNumber}`, icon: <Clock className="h-4 w-4" /> },
            { label: 'Estimated Wait', value: `${data.waitTime} mins`, icon: <Clock className="h-4 w-4" /> },
            { label: 'Doctor', value: data.doctorName, icon: <Stethoscope className="h-4 w-4" /> }
          ],
          actions: [
            { label: 'View Queue', variant: 'outline', action: () => data.onViewQueue?.() },
            { label: 'Call Next', variant: 'default', action: () => data.onCallNext?.() }
          ]
        }

      case 'consultation':
        return {
          icon: <Stethoscope className="h-12 w-12 text-purple-500" />,
          title: 'Consultation Completed!',
          subtitle: data.labTests ? 'Lab tests have been ordered' : 'Treatment plan provided',
          details: [
            { label: 'Patient', value: data.patientName, icon: <User className="h-4 w-4" /> },
            { label: 'Diagnosis', value: data.diagnosis, icon: <FileText className="h-4 w-4" /> },
            ...(data.labTests ? [{ label: 'Lab Tests', value: `${data.labTests.length} tests ordered`, icon: <TestTube className="h-4 w-4" /> }] : []),
            ...(data.followUp ? [{ label: 'Follow-up', value: data.followUpDate, icon: <Calendar className="h-4 w-4" /> }] : [])
          ],
          actions: [
            { label: 'Print Prescription', variant: 'outline', action: () => data.onPrintPrescription?.() },
            ...(data.labTests ? [{ label: 'Forward to Lab', variant: 'default', action: () => data.onForwardToLab?.() }] : [])
          ]
        }

      case 'lab_assignment':
        return {
          icon: <TestTube className="h-12 w-12 text-orange-500" />,
          title: 'Lab Tests Assigned!',
          subtitle: 'Tests have been forwarded to lab technician',
          details: [
            { label: 'Patient', value: data.patientName, icon: <User className="h-4 w-4" /> },
            { label: 'Lab Technician', value: data.labTechName, icon: <User className="h-4 w-4" /> },
            { label: 'Tests Count', value: `${data.testsCount} tests`, icon: <TestTube className="h-4 w-4" /> },
            { label: 'Priority', value: data.priority, icon: <Clock className="h-4 w-4" /> }
          ],
          actions: [
            { label: 'View Lab Queue', variant: 'outline', action: () => data.onViewLabQueue?.() },
            { label: 'Track Progress', variant: 'default', action: () => data.onTrackProgress?.() }
          ]
        }

      case 'lab_completion':
        return {
          icon: <FileText className="h-12 w-12 text-green-500" />,
          title: 'Lab Tests Completed!',
          subtitle: 'Results are ready for review',
          details: [
            { label: 'Patient', value: data.patientName, icon: <User className="h-4 w-4" /> },
            { label: 'Tests Completed', value: `${data.testsCount} tests`, icon: <TestTube className="h-4 w-4" /> },
            { label: 'Report Generated', value: data.reportTime, icon: <FileText className="h-4 w-4" /> },
            { label: 'Lab Charges', value: `₹${data.labCharges}`, icon: <CreditCard className="h-4 w-4" /> }
          ],
          actions: [
            { label: 'View Report', variant: 'outline', action: () => data.onViewReport?.() },
            { label: 'Process Billing', variant: 'default', action: () => data.onProcessBilling?.() }
          ]
        }

      case 'billing':
        return {
          icon: <CreditCard className="h-12 w-12 text-green-500" />,
          title: 'Payment Processed Successfully!',
          subtitle: 'Transaction completed',
          details: [
            { label: 'Patient', value: data.patientName, icon: <User className="h-4 w-4" /> },
            { label: 'Total Amount', value: `₹${data.totalAmount}`, icon: <CreditCard className="h-4 w-4" /> },
            { label: 'Payment Method', value: data.paymentMethod, icon: <CreditCard className="h-4 w-4" /> },
            { label: 'Transaction ID', value: data.transactionId, icon: <FileText className="h-4 w-4" /> }
          ],
          actions: [
            { label: 'Print Receipt', variant: 'outline', action: () => data.onPrintReceipt?.() },
            { label: 'Send SMS', variant: 'default', action: () => data.onSendSMS?.() }
          ]
        }

      default:
        return {
          icon: <CheckCircle className="h-12 w-12 text-green-500" />,
          title: 'Operation Successful!',
          subtitle: 'The process has been completed successfully',
          details: [],
          actions: []
        }
    }
  }

  const content = getPopupContent()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isVisible ? 'opacity-50' : 'opacity-0'
        }`}
        onClick={handleClose}
      />
      
      {/* Popup */}
      <div className={`relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="h-5 w-5 text-gray-500" />
        </button>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gray-50 rounded-full">
              {content.icon}
            </div>
          </div>

          {/* Title & Subtitle */}
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {content.title}
          </h2>
          <p className="text-gray-600 mb-6">
            {content.subtitle}
          </p>

          {/* Details */}
          {content.details.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
              <div className="space-y-3">
                {content.details.map((detail, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      {detail.icon}
                      <span className="text-sm font-medium">{detail.label}:</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          {content.actions.length > 0 && (
            <div className="flex gap-3">
              {content.actions.map((action, index) => (
                <Button
                  key={index}
                  variant={action.variant}
                  onClick={action.action}
                  className="flex-1"
                >
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Auto-close progress bar */}
        {autoClose && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 rounded-b-2xl overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all ease-linear"
              style={{
                width: '100%',
                animation: `shrink ${duration}ms linear forwards`
              }}
            />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  )
}