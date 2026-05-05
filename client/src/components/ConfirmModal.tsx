type ConfirmModalProps = {
  isOpen: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
}

export const ConfirmModal = ({
  isOpen,
  title,
  message,
  confirmText = 'Под заказ',
  cancelText = 'Отмена',
  onConfirm,
  onCancel
}: ConfirmModalProps) => {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title">
      <div className="modal-card">
        <div className="modal-icon" aria-hidden="true">
          !
        </div>
        <h3 id="confirm-modal-title">{title}</h3>
        <p className="modal-message">{message}</p>
        <p className="modal-note">Менеджер уточнит сроки поставки после оформления.</p>

        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onCancel}>
            {cancelText}
          </button>
          <button type="button" className="button" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}