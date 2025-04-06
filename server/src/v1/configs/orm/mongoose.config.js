export const populateFieldsTask = [
    {
        path: 'createdBy',
        select: '-password -createdAt -points -updatedAt -email -phone -role',
    },
    {
        path: 'assignedTo',
        select: '-password -createdAt -points -updatedAt -email -phone -role',
    },
];
