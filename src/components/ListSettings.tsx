import type { AnyList } from '@/types'
import { ICON_BUTTON, BORDERS } from '@/ui/styles'
import { useTranslation } from '@/hooks/useTranslation'

type ListSettingsProps = {
  list: AnyList
  onTogglePin?: ((listId: number) => void) | undefined
  onToggleArchive?: ((listId: number) => void) | undefined
  onEditList?: ((listId: number) => void) | undefined
  onDeleteList?: ((listId: number) => void) | undefined
}

const ListSettings = ({
  list,
  onTogglePin,
  onToggleArchive,
  onEditList,
  onDeleteList,
}: ListSettingsProps) => {
  const { t } = useTranslation()

  return (
    <div className={`flex gap-3 mt-4 pt-4 border-t ${BORDERS.primary}`}>
      {onTogglePin && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onTogglePin(list.id)
          }}
          className={`text-2xl ${ICON_BUTTON.combined}`}
          title={list.pinned ? t.list.actions.unpin : t.list.actions.pin}
        >
          📌
        </button>
      )}
      {onToggleArchive && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleArchive(list.id)
          }}
          className={`text-2xl ${ICON_BUTTON.combined}`}
          title={list.archived ? t.list.actions.unarchive : t.list.actions.archive}
        >
          📂
        </button>
      )}
      {onEditList && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onEditList(list.id)
          }}
          className={`text-2xl ${ICON_BUTTON.combined}`}
          title={t.common.actions.edit}
        >
          ✏️
        </button>
      )}
      {onDeleteList && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDeleteList(list.id)
          }}
          className={`text-2xl ${ICON_BUTTON.combined}`}
          title={t.common.actions.delete}
        >
          🗑️
        </button>
      )}
    </div>
  )
}

export default ListSettings
