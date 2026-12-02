import React from 'react'

export const TimeSlots = ({ slots, onTimeSelect, selectedTime }) => {
  if (!slots) return <p>Загрузка...</p>

  return (
    <div style={{ width: '320px', background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <h4 style={{ marginTop: 0, color: '#333' }}>Доступное время</h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '16px' }}>
        {slots.map((slot, index) => {
          const isSelected = selectedTime === slot.time
          const isUnavailable = !slot.available

          const style = {
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid',
            textAlign: 'center',
            cursor: isUnavailable ? 'not-allowed' : 'pointer',
            backgroundColor: isSelected ? '#CDA975' : 'transparent',
            color: isUnavailable ? '#ccc' : (isSelected ? '#fff' : '#333'),
            borderColor: isSelected ? '#CDA975' : '#ddd',
            fontWeight: isSelected ? 'bold' : 'normal',
            opacity: isUnavailable ? 0.5 : 1
          }

          return (
            <button
              key={index}
              onClick={() => !isUnavailable && onTimeSelect(slot.time)}
              disabled={isUnavailable}
              style={style}
            >
              {slot.time}
              {isUnavailable && <div style={{ fontSize: '10px', color: '#999', marginTop: '4px' }}>Занято</div>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
