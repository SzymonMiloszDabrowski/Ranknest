import { memo } from 'react'
import type { AnyList } from '@/types'
import { useTranslation } from '@/hooks/useTranslation'
import { TEXT, SCALE } from '@/ui/styles'

import ListSettings from '@/components/ListSettings'

interface ListGridProps {
  lists: AnyList[]
  onSelectList: (listId: number) => void
  onTogglePin?: (listId: number) => void
  onToggleArchive?: (listId: number) => void
  onEditList?: (listId: number) => void
  onDeleteList?: (listId: number) => void
}

export const ListGrid = memo(
  ({
    lists,
    onSelectList,
    onTogglePin,
    onToggleArchive,
    onEditList,
    onDeleteList,
  }: ListGridProps) => {
    const { t } = useTranslation()

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {lists.map((list) => (
          <div
            key={list.id}
            className={`flex flex-col justify-between p-6 glass rounded-2xl transition-all duration-300 ${SCALE.hover.sm} hover:shadow-2xl hover:-translate-y-1 group`}
          >
            <div onClick={() => onSelectList(list.id)} className="cursor-pointer">
              <h3
                className={`text-xl font-semibold ${TEXT.primary} mb-3 flex items-center gap-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`}
              >
                <span
                  className={`text-3xl transition-transform ${SCALE.hover.md.replace('hover:', 'group-hover:')}`}
                >
                  {list.emoji}
                </span>
                <span>{list.name}</span>
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-1 font-medium">
                {t.form.listType.type}:{' '}
                {list.type === 'rating' ? t.form.listType.rating : t.form.listType.tier}
              </p>
              <p className={`text-sm ${TEXT.secondary}`}>
                {t.list.display.itemsNumber.replace('{count}', list.items.length.toString())}
              </p>
            </div>
            {(onTogglePin || onToggleArchive || onEditList || onDeleteList) && (
              <ListSettings
                list={list}
                onTogglePin={onTogglePin}
                onToggleArchive={onToggleArchive}
                onEditList={onEditList}
                onDeleteList={onDeleteList}
              />
            )}
          </div>
        ))}
        {lists.length === 0 && (
          <p className="text-gray-700 dark:text-gray-300">{t.list.empty.noItems}</p>
        )}
      </div>
    )
  }
)

ListGrid.displayName = 'ListGrid'
