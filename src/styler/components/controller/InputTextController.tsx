import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import type { FillType, InputTextType } from '@/styler/types/style';
import { decodeTextareaText, encodeTextareaText } from '@/styler/utils/string';
import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { DndContext, type DragEndEvent, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVerticalIcon } from 'lucide-react';
import { useStyleConfigStore } from '@/styler/store/useStyleConfigStore';
import ColorController from './ColorController';

interface InputTextControllerProps {
  path: string;
  options: InputTextType;
}

type ItemId = 'text' | 'highlight';
type SortableItem = { id: ItemId; label: string; value: string; order: number };

const SortableTextareaRow = (props: {
  id: ItemId;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}) => {
  const { id, label, value, onChange } = props;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  return (
    <Field ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} className={isDragging ? 'opacity-70' : ''}>
      <div className="mb-1 flex items-center justify-between gap-1">
        <button type="button" className="cursor-grab" aria-label={`${label} drag handle`} {...attributes} {...listeners}>
          <GripVerticalIcon size={20} className="opacity-50" />
        </button>
        <Textarea value={value} onChange={onChange} placeholder={label} />
      </div>
    </Field>
  );
};

export default function InputTextController(props: InputTextControllerProps) {
  const updatePreviewConfig = useStyleConfigStore((s) => s.updatePreviewConfig);
  const { path, options } = props;
  const [inputText, setInputText] = useState<string>(options.text.value);
  const [inputTextOrder, setInputTextOrder] = useState<number>(options.text.order);
  const [inputTextColor, setInputTextColor] = useState<FillType>(options.text.color);

  const [highlightText, setHighlightText] = useState<string>(options.highlight?.value ?? '');
  const [highlightTextOrder, setHighlightTextOrder] = useState<number>(options.highlight?.order ?? 1);

  const hasHighlight = Boolean(options.highlight);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const sortedItems = useMemo<SortableItem[]>(() => {
    const items: SortableItem[] = [
      { id: 'text', label: 'Please enter input text...', value: decodeTextareaText(inputText), order: inputTextOrder },
    ];

    if (hasHighlight) {
      items.push({
        id: 'highlight',
        label: 'Please enter highlight text...',
        value: decodeTextareaText(highlightText),
        order: highlightTextOrder,
      });
    }

    return items.sort((a, b) => a.order - b.order);
  }, [hasHighlight, highlightText, highlightTextOrder, inputText, inputTextOrder]);

  const onChangeInputText = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInputText(encodeTextareaText(value));
  };

  const onChangeHighlightText = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setHighlightText(encodeTextareaText(value));
  };

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !hasHighlight) return;

    const ids = sortedItems.map((item) => item.id);
    const oldIndex = ids.indexOf(active.id as ItemId);
    const newIndex = ids.indexOf(over.id as ItemId);
    if (oldIndex < 0 || newIndex < 0) return;

    const moved = arrayMove(ids, oldIndex, newIndex);

    moved.forEach((id, index) => {
      if (id === 'text') setInputTextOrder(index);
      if (id === 'highlight') setHighlightTextOrder(index);
    });
  };

  useEffect(() => {
    // Init Input Text
    setInputText(options.text.value);
    setInputTextOrder(options.text.order);
    setInputTextColor(options.text.color);

    // Init Highlight Text
    setHighlightText(options.highlight?.value ?? '');
    setHighlightTextOrder(options.highlight?.order ?? 1);
  }, [path, options]);

  useUpdateStyle(`${path}.text.value`, inputText);
  useUpdateStyle(`${path}.text.order`, inputTextOrder);

  useEffect(() => {
    if (!hasHighlight) return;
    updatePreviewConfig(`${path}.highlight.value`, hasHighlight ? highlightText : null);
    updatePreviewConfig(`${path}.highlight.order`, hasHighlight ? highlightTextOrder : null);
  }, [highlightText, highlightTextOrder, hasHighlight, path, updatePreviewConfig]);

  return (
    <FieldGroup>
      {hasHighlight ? (
        <Field>
          <FieldLabel>Input Text</FieldLabel>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={sortedItems.map((item) => item.id)} strategy={verticalListSortingStrategy}>
              {sortedItems.map((item) =>
                item.id === 'text' ? (
                  <SortableTextareaRow key={item.id} id="text" label={item.label} value={item.value} onChange={onChangeInputText} />
                ) : (
                  <SortableTextareaRow
                    key={item.id}
                    id="highlight"
                    label={item.label}
                    value={item.value}
                    onChange={onChangeHighlightText}
                  />
                ),
              )}
            </SortableContext>
          </DndContext>
        </Field>
      ) : (
        <Field>
          <FieldLabel>Input Text</FieldLabel>
          <Textarea value={decodeTextareaText(inputText)} onChange={onChangeInputText} />
          <ColorController path={`${path}.text.color`} value={inputTextColor} />
        </Field>
      )}
    </FieldGroup>
  );
}
