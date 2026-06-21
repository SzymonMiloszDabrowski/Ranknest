import { useState, useRef } from 'react'
import type { ListType, AnyList } from '@/types'
import type { TierId } from '@/constants'
import { CreateListDialog } from '@/components/dialogs'
import type { CreateListDialogHandle } from '@/components/dialogs'
import { ListGrid } from '@/components/ListGrid'
import { useTranslation } from '@/hooks/useTranslation'
import { Button } from '@/ui/Button'
import { GLASS, TEXT } from '@/ui/styles'

interface ListSelectorProps {
  lists: AnyList[]
  onCreateList: (
    name: string,
    type: ListType,
    emoji: string,
    availableTiers?: TierId[],
    customTierNames?: Partial<Record<TierId, string>>
  ) => void
  onSelectList: (listId: number) => void
  onTogglePin: (listId: number) => void
  onToggleArchive: (listId: number) => void
  onEditList: (listId: number) => void
  onDeleteList: (listId: number) => void
}

export const ListSelectorView = ({
  lists,
  onCreateList,
  onSelectList,
  onTogglePin,
  onToggleArchive,
  onEditList,
  onDeleteList,
}: ListSelectorProps) => {
  const [showArchived, setShowArchived] = useState(false)
  const { t } = useTranslation()
  const createListDialogRef = useRef<CreateListDialogHandle>(null)

  const pinnedLists = lists.filter((list) => list.pinned && !list.archived)
  const activeLists = lists.filter((list) => !list.pinned && !list.archived)
  const archivedLists = lists.filter((list) => list.archived)

  return (
    <>
      <CreateListDialog ref={createListDialogRef} onCreate={onCreateList} />

      {pinnedLists.length > 0 && (
        <section className="mb-10">
          <header className={`${GLASS.section} flex items-center justify-between mb-5`}>
            <h2 className={`text-2xl font-bold ${TEXT.primary} drop-shadow-sm`}>
              📌 {t.list.sections.pinnedLists}
            </h2>
          </header>
          <ListGrid
            lists={pinnedLists}
            onSelectList={onSelectList}
            onTogglePin={onTogglePin}
            onToggleArchive={onToggleArchive}
            onEditList={onEditList}
            onDeleteList={onDeleteList}
          />
        </section>
      )}

      <section>
        <header
          className={`${GLASS.section} flex items-center justify-between mb-5 flex-wrap gap-3`}
        >
          <h1 className={`text-3xl font-bold ${TEXT.primary} drop-shadow-sm`}>
            {t.list.navigation.yourLists}
          </h1>
          <Button onClick={() => createListDialogRef.current?.open()}>
            + {t.list.actions.addList}
          </Button>
        </header>
        <ListGrid
          lists={activeLists}
          onSelectList={onSelectList}
          onTogglePin={onTogglePin}
          onToggleArchive={onToggleArchive}
          onEditList={onEditList}
          onDeleteList={onDeleteList}
        />
      </section>

      {archivedLists.length > 0 && (
        <section className="mt-10">
          <header
            className={`${GLASS.section} flex items-center justify-between mb-5 flex-wrap gap-3`}
          >
            <h2 className={`text-2xl font-bold ${TEXT.primary} drop-shadow-sm`}>
              📂 {t.list.sections.archivedLists}
            </h2>
            <Button variant="secondary" onClick={() => setShowArchived(!showArchived)}>
              {showArchived ? t.common.actions.hide : t.common.actions.show} ({archivedLists.length}
              )
            </Button>
          </header>
          {showArchived && (
            <ListGrid
              lists={archivedLists}
              onSelectList={onSelectList}
              onTogglePin={onTogglePin}
              onToggleArchive={onToggleArchive}
              onEditList={onEditList}
              onDeleteList={onDeleteList}
            />
          )}
        </section>
      )}
    </>
  )
}
