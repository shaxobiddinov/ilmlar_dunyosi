import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase/config'; // ✅ To'g'ri path (firebase deb)
import './admin.scss';
import UploadData from '../UploadData';

function AdminPanel() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editPrice, setEditPrice] = useState('');

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const coursesRef = collection(db, 'courses');
            const snapshot = await getDocs(coursesRef);
            const coursesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            
            console.log('Topilgan kurslar:', coursesData.length);
            setCourses(coursesData);
            setLoading(false);
        } catch (error) {
            console.error('Kurslarni yuklashda xatolik:', error);
            alert('Xatolik: ' + error.message);
            setLoading(false);
        }
    };

    const handleEdit = (course) => {
        setEditingId(course.id);
        setEditPrice(course.courseTextPrice);
    };

    const handleSave = async (courseId) => {
        try {
            const courseRef = doc(db, 'courses', courseId);
            await updateDoc(courseRef, {
                courseTextPrice: editPrice
            });
            
            alert('✅ Narx muvaffaqiyatli o\'zgartirildi!');
            setEditingId(null);
            fetchCourses();
        } catch (error) {
            console.error('Saqlashda xatolik:', error);
            alert('❌ Xatolik yuz berdi: ' + error.message);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditPrice('');
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>⏳ Yuklanmoqda...</div>;
    }

    return (
        <div className="admin-panel">
            <h1>🎓 Admin Panel - Kurslar Narxini Boshqarish</h1>
            
            {/* Upload tugmasi */}
            <UploadData />

            {/* Agar kurslar bo'sh bo'lsa */}
            {courses.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', background: '#fff3cd', borderRadius: '8px', margin: '20px 0' }}>
                    <h3>⚠️ Kurslar topilmadi!</h3>
                    <p>Yuqoridagi "Kurslarni Yuklash" tugmasini bosing</p>
                </div>
            )}
            
            {/* Kurslar jadvali */}
            {courses.length > 0 && (
                <div className="courses-table">
                    <table>
                        <thead>
                            <tr>
                                <th>№</th>
                                <th>Kurs nomi</th>
                                <th>Hozirgi narx</th>
                                <th>Amallar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map((course, index) => (
                                <tr key={course.id}>
                                    <td>{index + 1}</td>
                                    <td>{course.courseTextRgb}</td>
                                    <td>
                                        {editingId === course.id ? (
                                            <input
                                                type="text"
                                                value={editPrice}
                                                onChange={(e) => setEditPrice(e.target.value)}
                                                placeholder="Yangi narx kiriting"
                                                className="price-input"
                                            />
                                        ) : (
                                            <span className="current-price">{course.courseTextPrice}</span>
                                        )}
                                    </td>
                                    <td>
                                        {editingId === course.id ? (
                                            <div className="action-buttons">
                                                <button 
                                                    onClick={() => handleSave(course.id)}
                                                    className="btn-save"
                                                >
                                                    ✓ Saqlash
                                                </button>
                                                <button 
                                                    onClick={handleCancel}
                                                    className="btn-cancel"
                                                >
                                                    ✕ Bekor qilish
                                                </button>
                                            </div>
                                        ) : (
                                            <button 
                                                onClick={() => handleEdit(course)}
                                                className="btn-edit"
                                            >
                                                ✎ O'zgartirish
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default AdminPanel;
```

## 4. Folder Strukturangiz To'g'rimi?

Tekshiring:
// ```
// src/
// ├── firebase/
// │   └── config.js          ✅ (frebase emas!)
// ├── utils/
// │   └── uploadCourses.js   ✅
// ├── components/
// │   ├── UploadData.jsx     ✅
// │   ├── Admin/
// │   │   ├── AdminPanel.jsx ✅
// │   │   └── admin.scss     ✅
// │   └── BestSellCourse/
// │       ├── BestSellCourse.jsx
// │       └── BestSellCourse.js (API)