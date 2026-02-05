// import { Permission } from '@/constants';

// export type { BreadcrumbItemProps } from '@/shared/components/PageBreadcrumb.vue';
// export type { ColumnProps } from '@/shared/components/DataTable.vue';
// export type { DescriptionsFieldProps } from '@/shared/components/Descriptions.vue';
// export type { TagProps } from '@/shared/components/Tag.vue';

export interface IMenuItem {
  key?: string
  to: string
  label: string
  icon?: any
  authorities?: string[]
  subMenus?: IMenuItem[]
  type?: 'group'
}

export interface MenuProps {
  menus: IMenuItem[]
}

export interface MenuItemProps {
  menu: IMenuItem
}

// export type Permission = (typeof Permission)[keyof typeof Permission]
