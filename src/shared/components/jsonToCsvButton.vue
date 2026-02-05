<template>
    <div :id="idName" @click="generate">
        <slot>Download {{ name }}</slot>
    </div>
</template>

<script setup lang="ts">
import { computed, defineProps, defineEmits } from 'vue';
import mapKeys from 'lodash.mapkeys';
import pickBy from 'lodash.pickby';
import pick from 'lodash.pick';
import { saveAs } from 'file-saver';
import { unparse } from 'papaparse';

interface Props {
    data: any[];
    fields?: string[] | ((value: any, key: string) => boolean) | object;
    name?: string;
    delimiter?: string;
    separatorExcel?: boolean;
    encoding?: string;
    advancedOptions?: object;
    labels?: object | ((value: any, key: string) => string);
    testing?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    name: 'data.csv',
    delimiter: ',',
    separatorExcel: false,
    encoding: 'utf-8',
    advancedOptions: () => ({}),
    testing: false,
});

const emit = defineEmits(['export-started', 'export-finished']);

const isType = (value: any, type: string) => typeof value === type;

const idName = computed(() => {
    const now = new Date().getTime();
    return 'export_' + now;
});

const labelsFunctionGenerator = () => {
    let labels: any = props.labels;
    if (
        !isType(labels, 'undefined') &&
        !isType(labels, 'function') &&
        !isType(labels, 'object')
    ) {
        throw new Error('Labels needs to be a function(value,key) or object.');
    }

    if (isType(labels, 'function')) {
        return (item: any) => {
            let _mapKeys = mapKeys(item, labels);
            return _mapKeys;
        };
    }

    if (isType(labels, 'object')) {
        return (item: any) => {
            return mapKeys(item, (value: any, key: string) => {
                return labels[key] || key;
            });
        };
    }

    return (item: any) => item;
};

const fieldsFunctionGenerator = () => {
    let fields: any = props.fields;
    if (
        !isType(fields, 'undefined') &&
        !isType(fields, 'function') &&
        !isType(fields, 'object') &&
        !Array.isArray(fields)
    ) {
        throw new Error('Fields needs to be a function(value,key) or array.');
    }

    if (
        isType(fields, 'function') ||
        (isType(fields, 'object') && !Array.isArray(fields))
    ) {
        return (item: any) => {
            return pickBy(item, fields);
        };
    }

    if (Array.isArray(fields)) {
        return (item: any) => {
            return pick(item, fields);
        };
    }
    return (item: any) => item;
};

const cleaningData = () => {
    if (isType(props.fields, 'undefined') && isType(props.labels, 'undefined')) {
        return props.data;
    }

    const labels = labelsFunctionGenerator();
    const fields = fieldsFunctionGenerator();

    return props.data.map((item) => labels(fields(item)));
};

const exportableData = computed(() => {
    const filteredData = cleaningData();
    if (!filteredData.length) {
        return null;
    }
    return filteredData;
});

const generate = () => {
    emit('export-started');
    const dataExport = exportableData.value;

    if (!dataExport) {
        console.error('No data to export');
        return;
    }

    let csv = unparse(
        dataExport,
        Object.assign(
            {
                delimiter: props.delimiter,
                encoding: props.encoding,
            },
            props.advancedOptions
        )
    );

    if (props.separatorExcel) {
        csv = 'SEP=' + props.delimiter + '\r\n' + csv;
    }
    //Add BOM when UTF-8
    if (props.encoding === 'utf-8') {
        csv = '\ufeff' + csv;
    }
    emit('export-finished');
    if (!props.testing) {
        let blob = new Blob([csv], {
            type: 'text/csv;charset=' + props.encoding,
        });
        saveAs(blob, props.name);
    }
};
</script>

<style scoped>
div {
    display: inline;
}
</style>