import React from 'react'

const steps = [
  { id: 1, title: 'Услуга' },
  { id: 2, title: 'Мастер' },
  { id: 3, title: 'Дата и время' },
  { id: 4, title: 'Подтверждение' },
  { id: 5, title: 'Готово' }
]

export const ProgressBar = ({ currentStep }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', padding: '0 20px' }}>
    {steps.map((step) => {
      const isActive = step.id === currentStep
      const isCompleted = step.id < currentStep
      return (
        <React.Fragment key={step.id}>
          <div style={{ 
            width: 24, 
            height: 24, 
            borderRadius: '50%', 
            backgroundColor: isCompleted ? '#CDA975' : '#E5E5E5',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '14px'
          }}>
            {step.id}
          </div>
          {step.id < 5 && (
            <div style={{ 
              flex: 1, 
              height: 2, 
              backgroundColor: isCompleted ? '#CDA975' : '#E5E5E5',
              margin: '0 8px'
            }} />
          )}
        </React.Fragment>
      )
    })}
  </div>
)
