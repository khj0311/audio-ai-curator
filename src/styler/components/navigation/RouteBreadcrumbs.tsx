import { useRouteMeta, type BreadcrumbsItemProps } from '@/styler/hooks/useRouteMeta';
import {
  Breadcrumbs,
  BreadcrumbsItem,
  BreadcrumbsLink,
  BreadcrumbsList,
  BreadcrumbsPage,
  BreadcrumbsSeparator,
} from '@/styler/ui/navigation/Breadcrumbs';
import { Link } from 'react-router-dom';
import { Fragment } from 'react/jsx-runtime';

interface BreadcrumbsProps {
  items?: BreadcrumbsItemProps[];
  root?: { label?: string; to?: string };
  hideRoot?: boolean;
  className?: string;
  listClassName?: string;
}

export default function RouteBreadcrumbs(props: BreadcrumbsProps) {
  useRouteMeta();
  const { items, root, hideRoot = false, className, listClassName } = props;
  const { breadcrumbsItems } = useRouteMeta();
  const data = items ?? breadcrumbsItems;

  const rootLabel = root?.label ?? 'Home';
  const rootTo = root?.to ?? '/';

  const hasCrumbs = data && data.length > 0;

  return (
    <Breadcrumbs className={className}>
      <BreadcrumbsList className={listClassName}>
        {!hideRoot && (
          <BreadcrumbsItem>
            {hasCrumbs ? (
              <BreadcrumbsLink asChild>
                <Link to={rootTo}>{rootLabel}</Link>
              </BreadcrumbsLink>
            ) : (
              <BreadcrumbsPage>{rootLabel}</BreadcrumbsPage>
            )}
          </BreadcrumbsItem>
        )}

        {!hideRoot && hasCrumbs && <BreadcrumbsSeparator />}

        {data.map((bc, idx) => {
          const isLast = idx === data.length - 1;
          return (
            <Fragment key={`crumb-${idx}`}>
              <BreadcrumbsItem>
                {isLast ? (
                  <BreadcrumbsPage>{bc.label}</BreadcrumbsPage>
                ) : bc.to ? (
                  <BreadcrumbsLink asChild>
                    <Link to={bc.to}>{bc.label}</Link>
                  </BreadcrumbsLink>
                ) : (
                  <BreadcrumbsLink>{bc.label}</BreadcrumbsLink>
                )}
              </BreadcrumbsItem>
              {!isLast && <BreadcrumbsSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbsList>
    </Breadcrumbs>
  );
}
