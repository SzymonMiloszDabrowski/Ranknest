import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import { ListViewRouter } from '@/views/ListViewRouter'
import { useLists, useError } from '@/hooks'
import { HamburgerMenu } from '@/components/HamburgerMenu'
import { EditListDialog, DeleteListDialog } from '@/components/dialogs'
import type { EditListDialogHandle, DeleteListDialogHandle } from '@/components/dialogs'
import { useTranslation } from '@/hooks/useTranslation'
import Toast from './ui/Toast'
import { ErrorToast, LoadingFallback } from '@/ui'
import { GLASS } from '@/ui/styles'
import logoBlack from '@/assets/images/brand/logo-with-name-black.svg'
import logoWhite from '@/assets/images/brand/logo-with-name-white.svg'

// Lazy load ListSelectorView for code splitting
const ListSelectorView = lazy(() =>
  import('@/views/ListSelectorView').then((module) => ({ default: module.ListSelectorView }))
)

function App() {
  const {
    lists,
    currentList,
    currentListId,
    createList,
    updateListItems,
    updateListName,
    updateTierListCustomNames,
    deleteList,
    togglePinList,
    toggleArchiveList,
    selectList,
    goBack,
  } = useLists()
  const { error, clearError } = useError()
  const { t } = useTranslation()
  const [editingListId, setEditingListId] = useState<number | null>(null)
  const [editingListName, setEditingListName] = useState('')
  const [editingListEmoji, setEditingListEmoji] = useState<string>('📝')

  const editListDialogRef = useRef<EditListDialogHandle>(null)
  const deleteListDialogRef = useRef<DeleteListDialogHandle>(null)

  // Update editing list name when editing list changes
  useEffect(() => {
    if (editingListId !== null) {
      const list = lists.find((l) => l.id === editingListId)
      if (list) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEditingListName(list.name)

        setEditingListEmoji(list.emoji)
      }
    }
  }, [editingListId, lists])

  const handleEditListFromGrid = useCallback((listId: number) => {
    setEditingListId(listId)
    editListDialogRef.current?.open()
  }, [])

  const handleSaveEditList = useCallback(
    (newName: string, newEmoji: string) => {
      if (editingListId !== null) {
        updateListName(editingListId, newName, newEmoji)
        setEditingListId(null)
      }
    },
    [editingListId, updateListName]
  )

  const handleDeleteListFromGrid = useCallback((listId: number) => {
    setEditingListId(listId)
    deleteListDialogRef.current?.open()
  }, [])

  const handleConfirmDeleteList = useCallback(() => {
    const targetId = editingListId || currentListId
    if (targetId !== null) {
      deleteList(targetId)
      setEditingListId(null)
    }
  }, [editingListId, currentListId, deleteList])

  return (
    <div className="max-w-4xl mx-auto min-h-screen py-8 px-4 transition-colors">
      <header className={`${GLASS.section} flex justify-between items-center mb-5 gap-4`}>
        <button onClick={goBack} className="cursor-pointer">
          <img
            src={logoBlack}
            alt="RankNest"
            height={48}
            width={298}
            className="h-6 sm:h-12 w-auto dark:hidden drop-shadow-lg"
          />
          <img
            src={logoWhite}
            alt="RankNest"
            height={48}
            width={298}
            className="h-6 sm:h-12 w-auto hidden dark:block drop-shadow-lg"
          />
        </button>
        <HamburgerMenu />
      </header>

      <Toast
        variant="secondary"
        message={t.app.safetyDisclaimer}
        cookieKey="safetyDisclaimerClosed"
        durationDays={60}
      />

      <EditListDialog
        ref={editListDialogRef}
        listName={editingListName}
        listEmoji={editingListEmoji}
        onSave={handleSaveEditList}
        onClose={() => setEditingListId(null)}
      />

      <DeleteListDialog ref={deleteListDialogRef} onConfirm={handleConfirmDeleteList} />

      <main>
        <Suspense fallback={<LoadingFallback />}>
          {currentListId === null || !currentList ? (
            <ListSelectorView
              lists={lists}
              onCreateList={createList}
              onSelectList={selectList}
              onTogglePin={togglePinList}
              onToggleArchive={toggleArchiveList}
              onEditList={handleEditListFromGrid}
              onDeleteList={handleDeleteListFromGrid}
            />
          ) : (
            <ListViewRouter
              list={currentList}
              onUpdateItems={updateListItems}
              onUpdateTierListCustomNames={updateTierListCustomNames}
              onBack={goBack}
            />
          )}
        </Suspense>
      </main>

      <footer
        className={`mt-16 ${GLASS.section} text-center text-sm text-gray-800 dark:text-gray-200 font-medium`}
      >
        <p>
          © {new Date().getFullYear()} RankNest. {t.app.licenseInfo}
        </p>
      </footer>

      <ErrorToast error={error} onClose={clearError} />
    </div>
  )
}

export default App
